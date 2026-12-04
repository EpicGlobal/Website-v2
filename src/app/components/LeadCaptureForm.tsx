'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { useAnalytics } from '@/hooks/useAnalytics';
import { HubSpotFormEmbed } from '@/app/components/HubSpotFormEmbed';
import { CopperlineScheduler } from '@/app/components/CopperlineScheduler';
import { currentVisitAttribution, hubspotAttributionFields, leadSubmissionAttribution } from '@/site/lead-attribution';
import { allowsNonEssentialTracking } from '@/site/privacy-preferences';
import { isWebsitePreview } from '@/site/preview-mode';

type LeadCaptureProvider = 'hubspot' | 'copperline' | 'shadow';

interface LeadCaptureFormProps {
  className?: string;
  formId?: string;
  placementId?: string;
  showScheduler?: boolean;
  successTitle?: string;
  successMessage?: string;
  /** HubSpot form ID for this placement (defaults to the strategy-call form). */
  hubspotFormId?: string;
  /** Use the real HubSpot form on the preview too (see HubSpotFormEmbed). */
  hubspotOnPreview?: boolean;
  /** Dec 3 2026 (Brex): show this site's own form and send it straight to HubSpot (hubspotFormId), on the preview too.
   * No Copperline gateway, no Turnstile, no calendar. Used by /contact and the assessment page. */
  hubspotDirect?: boolean;
}

const HUBSPOT_PORTAL_ID = '244950859';
/** HubSpot property for the Amazon storefront field (created by Jorgen, Dec 4 2026). */
const HUBSPOT_AMAZON_STOREFRONT_PROPERTY = 'amazon_storefront';

/** Dec 4 2026: dropdowns on the website inquiry form. Labels, order and stored values match the HubSpot properties
 * contact_role and yearly_sales_range exactly; change them in HubSpot too if they ever change here. */
const CONTACT_ROLES = [
  { value: 'owner', label: 'I own or run the brand' },
  { value: 'team', label: "I work on a brand's team" },
  { value: 'other', label: 'Something else (agency, press, partner or job question)' },
];
const YEARLY_SALES_RANGES = [
  { value: 'under_1m', label: 'Under $1M' },
  { value: '1m_to_5m', label: '$1M to $5M' },
  { value: '5m_to_20m', label: '$5M to $20M' },
  { value: '20m_plus', label: '$20M+' },
  { value: 'prefer_not_to_say', label: 'Prefer not to say' },
];
const HUBSPOT_CONSENT_TEXT =
  "I acknowledge Epic Global's Privacy Policy and agree that my information may be used to respond to this request.";

/** Dec 3 2026 (Brex): web addresses may be typed as domain.com or www.domain.com; add https:// when it's missing. */
const WEB_ADDRESS_PATTERN = String.raw`\s*(https?://)?([A-Za-z0-9\-]+\.)+[A-Za-z]{2,}(/\S*)?\s*`;
function normalizeWebAddress(value: string) {
  const trimmed = value.trim();
  if (!trimmed) return '';
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
}

function readHubSpotCookie() {
  const match = document.cookie.match(/(?:^|; )hubspotutk=([^;]+)/);
  return match ? decodeURIComponent(match[1]) : undefined;
}

const provider = (() => {
  const configured = String(process.env.NEXT_PUBLIC_LEAD_CAPTURE_PROVIDER ?? 'hubspot').toLowerCase();
  return ['hubspot', 'copperline', 'shadow'].includes(configured)
    ? configured as LeadCaptureProvider
    : 'hubspot';
})();

const leadGatewayUrl = String(process.env.NEXT_PUBLIC_LEAD_GATEWAY_URL ?? '/api/lead-capture').trim();
const turnstileSiteKey = String(process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? '').trim();

/** Dec 3 2026 (Brex): the HubSpot-direct form (Contact, assessment) sits on the dark site theme, so its fields are dark
 * glass with the Epic green focus ring; the other placements keep the light form. */
function fieldClass(dark = false) {
  return dark
    ? 'mt-1.5 w-full rounded-lg border border-white/15 bg-white/[0.06] px-3 py-2.5 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-[var(--pop)] focus:ring-2 focus:ring-[var(--pop)]/30'
    : 'mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-950 outline-none transition focus:border-cyan-600 focus:ring-2 focus:ring-cyan-200';
}

export function LeadCaptureForm({
  className = '',
  formId = 'book-a-call',
  placementId = 'book-a-call',
  showScheduler = true,
  successTitle = 'Thanks. Your request was submitted.',
  successMessage = 'Our team will review your information and follow up with the right next step.',
  hubspotFormId,
  hubspotOnPreview = false,
  hubspotDirect = false,
}: LeadCaptureFormProps) {
  const dark = hubspotDirect;
  const { trackFormStart, trackFormSubmit } = useAnalytics();
  const submissionRef = useRef<{ eventId: string; submittedAt: string } | null>(null);
  const analyticsFiredRef = useRef(false);
  const formStartedRef = useRef(false);
  const turnstileContainerRef = useRef<HTMLDivElement | null>(null);
  const turnstileWidgetRef = useRef<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [receiptId, setReceiptId] = useState('');
  const [contactRole, setContactRole] = useState('');
  const [submittedLead, setSubmittedLead] = useState({ name: '', email: '', company: '' });
  const [turnstileToken, setTurnstileToken] = useState('');
  const [securityStatus, setSecurityStatus] = useState<'loading' | 'challenge' | 'ready' | 'error'>('loading');
  const [securityAttempt, setSecurityAttempt] = useState(0);

  useEffect(() => {
    if (hubspotDirect || isWebsitePreview || provider !== 'copperline') return undefined;
    if (!turnstileSiteKey) {
      setSecurityStatus('error');
      return undefined;
    }
    let cancelled = false;
    let attempts = 0;
    const install = () => {
      attempts += 1;
      if (cancelled || turnstileWidgetRef.current || !turnstileContainerRef.current) return;
      if (!window.turnstile) {
        if (attempts >= 200) setSecurityStatus('error');
        return;
      }
      setSecurityStatus('challenge');
      try {
        turnstileWidgetRef.current = window.turnstile.render(turnstileContainerRef.current, {
          sitekey: turnstileSiteKey,
          action: 'lead_capture',
          appearance: 'always',
          size: 'flexible',
          'response-field': false,
          callback: (token) => {
            if (cancelled) return;
            setTurnstileToken(token);
            setSecurityStatus('ready');
          },
          'expired-callback': () => {
            if (cancelled) return;
            setTurnstileToken('');
            setSecurityStatus('challenge');
            if (turnstileWidgetRef.current && window.turnstile) {
              window.turnstile.reset(turnstileWidgetRef.current);
            }
          },
          'error-callback': () => {
            if (cancelled) return;
            setTurnstileToken('');
            setSecurityStatus('error');
          },
          'timeout-callback': () => {
            if (cancelled) return;
            setTurnstileToken('');
            setSecurityStatus('error');
          },
        });
      } catch {
        setTurnstileToken('');
        setSecurityStatus('error');
      }
    };
    install();
    const interval = window.setInterval(install, 50);
    return () => {
      cancelled = true;
      window.clearInterval(interval);
      if (turnstileWidgetRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetRef.current);
      }
      turnstileWidgetRef.current = null;
    };
  }, [securityAttempt]);

  const retrySecurityCheck = () => {
    setTurnstileToken('');
    setSecurityStatus('loading');
    if (turnstileWidgetRef.current && window.turnstile) {
      try {
        window.turnstile.remove(turnstileWidgetRef.current);
      } catch {
        // The retry cycle below will render a fresh widget even if the old one already disappeared.
      }
    }
    turnstileWidgetRef.current = null;
    setSecurityAttempt((current) => current + 1);
  };

  if (!hubspotDirect && (!isWebsitePreview || hubspotOnPreview) && provider !== 'copperline') {
    return (
      <div data-lead-capture-provider={provider}>
        <HubSpotFormEmbed
          className={className}
          formId={hubspotFormId}
          allowOnPreview={hubspotOnPreview}
          successTitle={successTitle}
          successMessage={successMessage}
        />
      </div>
    );
  }

  const startTracking = () => {
    if (formStartedRef.current) return;
    formStartedRef.current = true;
    trackFormStart('Epic Book a Call Form', {
      form_id: formId,
      form_type: hubspotDirect ? 'hubspot_api' : 'copperline_lead_capture',
      placement_id: placementId,
    });
  };

  const handleChangeAfterFailure = () => {
    startTracking();
    if (error) {
      submissionRef.current = null;
      setError('');
    }
  };

  const handleHubSpotSubmit = async (form: HTMLFormElement) => {
    if (isSubmitting || isSubmitted) return;
    startTracking();
    const values = new FormData(form);
    const value = (name: string) => String(values.get(name) || '').trim();
    setIsSubmitting(true);
    setError('');
    try {
      // Always sent: browser autofill can fill the hidden honeypot field, which used to make a real person's entry show
      // "sent" while nothing reached HubSpot. HubSpot filters spam itself.
      {
        const fields = [
          ['firstname', value('firstName')],
          ['lastname', value('lastName')],
          ['email', value('email')],
          ['company', value('company')],
          ['phone', value('phone')],
          ['website', normalizeWebAddress(value('website'))],
          [HUBSPOT_AMAZON_STOREFRONT_PROPERTY, normalizeWebAddress(value('amazonStorefront'))],
          ['contact_role', value('contactRole')],
          // "Something else" skips the sales question, so the property stays empty for those contacts.
          ['yearly_sales_range', value('contactRole') === 'other' ? '' : value('yearlySalesRange')],
          // Where the visitor came from. Without consent to optional tracking, only this visit is used (nothing stored).
          ...hubspotAttributionFields(allowsNonEssentialTracking() ? leadSubmissionAttribution() : currentVisitAttribution()),
        ]
          .filter(([name, fieldValue]) => name && fieldValue)
          .map(([name, fieldValue]) => ({ objectTypeId: '0-1', name, value: fieldValue }));
        const response = await window.fetch(
          // Dec 3 2026: the portal lives in HubSpot's na2 region. The global api.hsforms.com answered 200 but the
          // entries never appeared in HubSpot, so submissions go to the region's own host.
          `https://api-na2.hsforms.com/submissions/v3/integration/submit/${HUBSPOT_PORTAL_ID}/${hubspotFormId}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              fields,
              context: { hutk: readHubSpotCookie(), pageUri: window.location.href, pageName: document.title },
              legalConsentOptions: { consent: { consentToProcess: true, text: HUBSPOT_CONSENT_TEXT } },
            }),
          },
        );
        if (!response.ok) throw new Error('Your request could not be sent. Please check the fields and try again.');
      }
      // Shown under the thank-you so a tester can see HubSpot accepted it, and when.
      setReceiptId(`received by HubSpot at ${new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}`);
      setIsSubmitted(true);
      if (!analyticsFiredRef.current) {
        analyticsFiredRef.current = true;
        trackFormSubmit('Epic Book a Call Form', {
          form_id: formId,
          form_type: 'hubspot_api',
          placement_id: placementId,
        });
        window.gtag_report_conversion?.();
        window.fbq?.('track', 'Lead', { content_name: formId, content_category: placementId });
      }
      form.reset();
      setContactRole('');
    } catch (submissionError) {
      setError(submissionError instanceof Error
        ? submissionError.message
        : 'Your request could not be sent. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (hubspotDirect && hubspotFormId) {
      await handleHubSpotSubmit(event.currentTarget);
      return;
    }
    if (isWebsitePreview) {
      setError('Development preview: no information is submitted.');
      return;
    }
    if (isSubmitting || isSubmitted) return;
    startTracking();
    const form = event.currentTarget;
    const values = new FormData(form);
    const attempt = submissionRef.current ?? {
      eventId: `lead-${crypto.randomUUID()}`,
      submittedAt: new Date().toISOString(),
    };
    submissionRef.current = attempt;
    setIsSubmitting(true);
    setError('');
    try {
      if (!turnstileToken) throw new Error('The security check is still loading. Please wait a moment and try again.');
      const requestOptions: RequestInit = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          eventId: attempt.eventId,
          submittedAt: attempt.submittedAt,
          formId,
          turnstileToken,
          websiteFax: String(values.get('websiteFax') || ''),
          lead: {
            firstName: String(values.get('firstName') || ''),
            lastName: String(values.get('lastName') || ''),
            email: String(values.get('email') || ''),
            company: String(values.get('company') || ''),
            website: normalizeWebAddress(String(values.get('website') || '')),
            phone: String(values.get('phone') || ''),
            amazonStorefront: normalizeWebAddress(String(values.get('amazonStorefront') || '')),
          },
          consent: {
            privacyAcknowledged: values.get('privacyAcknowledged') === 'on',
            marketing: values.get('marketing') === 'on',
            capturedAt: attempt.submittedAt,
          },
          attribution: leadSubmissionAttribution(),
          context: {
            placementId,
            locale: navigator.language || 'en-US',
          },
        }),
      };
      const response = await window.fetch(leadGatewayUrl, requestOptions);
      const result = await response.json().catch(() => ({})) as {
        accepted?: boolean;
        receiptId?: string;
      };
      if (!response.ok || result.accepted !== true || !result.receiptId) {
        throw new Error('Your request could not be saved yet. Please try again.');
      }
      setReceiptId(result.receiptId);
      setSubmittedLead({
        name: [String(values.get('firstName') || ''), String(values.get('lastName') || '')].filter(Boolean).join(' '),
        email: String(values.get('email') || ''),
        company: String(values.get('company') || ''),
      });
      if (turnstileWidgetRef.current && window.turnstile) {
        window.turnstile.remove(turnstileWidgetRef.current);
        turnstileWidgetRef.current = null;
      }
      setIsSubmitted(true);
      if (!analyticsFiredRef.current) {
        analyticsFiredRef.current = true;
        trackFormSubmit('Epic Book a Call Form', {
          form_id: formId,
          form_type: 'copperline_lead_capture',
          placement_id: placementId,
          submission_receipt: result.receiptId,
        });
        window.gtag_report_conversion?.();
        window.fbq?.('track', 'Lead', {
          content_name: formId,
          content_category: placementId,
        });
      }
      form.reset();
    } catch (submissionError) {
      setTurnstileToken('');
      setSecurityStatus('loading');
      if (turnstileWidgetRef.current && window.turnstile) {
        window.turnstile.reset(turnstileWidgetRef.current);
      }
      setError(submissionError instanceof Error
        ? submissionError.message
        : 'Your request could not be saved yet. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className={`space-y-3 ${className}`}>
        <div
          className="flex items-start gap-3 rounded-xl border border-teal-700 bg-gradient-to-r from-slate-950 via-slate-900 to-teal-950 px-4 py-3.5 text-white shadow-lg"
          role="status"
        >
          <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-emerald-300/15">
            <CheckCircle2 className="h-5 w-5 text-emerald-300" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="text-base font-bold sm:text-lg">{successTitle}</h3>
            <p className="mt-0.5 text-xs leading-5 text-slate-200 sm:text-sm">{successMessage}</p>
            {receiptId ? (
              <p className="mt-1 truncate text-[11px] text-teal-200" title={`Confirmation: ${receiptId}`}>
                Confirmation: {receiptId}
              </p>
            ) : null}
          </div>
        </div>
        {showScheduler && !hubspotDirect ? <CopperlineScheduler prefill={submittedLead} /> : null}
      </div>
    );
  }

  return (
    <form
      className={`space-y-4 ${dark ? 'text-slate-100' : 'rounded-xl bg-white p-1 text-slate-950'} ${className}`}
      onChange={handleChangeAfterFailure}
      onFocusCapture={startTracking}
      onSubmit={handleSubmit}
      noValidate={false}
    >
      {hubspotDirect ? (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-medium">
            Which best describes you? <span aria-hidden="true">*</span>
            <select
              className={fieldClass(dark)}
              name="contactRole"
              required
              value={contactRole}
              onChange={(event) => setContactRole(event.target.value)}
            >
              <option className="bg-slate-900 text-white" value="" disabled>Choose one</option>
              {CONTACT_ROLES.map((role) => (
                <option className="bg-slate-900 text-white" key={role.value} value={role.value}>{role.label}</option>
              ))}
            </select>
          </label>
          {contactRole !== 'other' ? (
            <label className="text-sm font-medium">
              Approximate yearly sales <span aria-hidden="true">*</span>
              <select className={fieldClass(dark)} name="yearlySalesRange" required defaultValue="">
                <option className="bg-slate-900 text-white" value="" disabled>Choose a range</option>
                {YEARLY_SALES_RANGES.map((range) => (
                  <option className="bg-slate-900 text-white" key={range.value} value={range.value}>{range.label}</option>
                ))}
              </select>
            </label>
          ) : null}
        </div>
      ) : null}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          First name <span aria-hidden="true">*</span>
          <input className={fieldClass(dark)} name="firstName" autoComplete="given-name" maxLength={120} required />
        </label>
        <label className="text-sm font-medium">
          Last name <span aria-hidden="true">*</span>
          <input className={fieldClass(dark)} name="lastName" autoComplete="family-name" maxLength={120} required />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Work email <span aria-hidden="true">*</span>
        <input className={fieldClass(dark)} name="email" type="email" autoComplete="email" maxLength={320} required />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium">
          Company <span aria-hidden="true">*</span>
          <input className={fieldClass(dark)} name="company" autoComplete="organization" maxLength={240} required />
        </label>
        <label className="text-sm font-medium">
          Phone <span className={`font-normal ${dark ? 'text-slate-400' : 'text-slate-500'}`}>(optional)</span>
          <input className={fieldClass(dark)} name="phone" type="tel" autoComplete="tel" maxLength={80} />
        </label>
      </div>
      <label className="block text-sm font-medium">
        Company website <span aria-hidden="true">*</span>
        <input className={fieldClass(dark)} name="website" type="text" inputMode="url" autoCapitalize="none" spellCheck={false} pattern={WEB_ADDRESS_PATTERN} title="A web address, like example.com" placeholder="example.com" maxLength={2048} required />
      </label>
      <label className="block text-sm font-medium">
        Amazon storefront <span className={`font-normal ${dark ? 'text-slate-400' : 'text-slate-500'}`}>(optional)</span>
        <input className={fieldClass(dark)} name="amazonStorefront" type="text" inputMode="url" autoCapitalize="none" spellCheck={false} pattern={WEB_ADDRESS_PATTERN} title="A web address, like amazon.com/stores/yourbrand" placeholder="amazon.com/stores/..." maxLength={2048} />
      </label>
      <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
        <label>
          Website fax
          <input name="websiteFax" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className={`flex items-start gap-3 text-sm leading-5 ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
        <input className="mt-1 h-4 w-4 rounded border-slate-300 accent-[var(--pop)]" name="privacyAcknowledged" type="checkbox" required />
        <span>
          I acknowledge Epic Global&apos;s <a className={`font-medium underline ${dark ? 'text-[var(--pop)]' : 'text-cyan-700'}`} href="/privacy" target="_blank" rel="noreferrer">Privacy Policy</a> and agree that my information may be used to respond to this request.
        </span>
      </label>
      <div ref={turnstileContainerRef} className="w-full" aria-label="Security verification" />
      {securityStatus === 'error' ? (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900" role="alert">
          <p>The security check could not finish. Please try it again.</p>
          <button className="mt-2 font-semibold text-cyan-800 underline" type="button" onClick={retrySecurityCheck}>
            Retry security check
          </button>
        </div>
      ) : null}
      {error ? (
        <div className={`rounded-lg border p-3 text-sm ${dark ? 'border-red-400/40 bg-red-500/10 text-red-200' : 'border-red-200 bg-red-50 text-red-800'}`} role="alert">
          {error}
        </div>
      ) : null}
      <button
        className={`flex w-full items-center justify-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-70 ${dark ? 'bg-[var(--pop)] text-[var(--on-pop)] hover:bg-[var(--pop-hover)]' : 'bg-cyan-700 text-white hover:bg-cyan-800'}`}
        type="submit"
        disabled={hubspotDirect ? isSubmitting : isWebsitePreview || isSubmitting || !turnstileToken}
      >
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> : null}
        {hubspotDirect
          ? isSubmitting ? 'Sending…' : 'Send message'
          : isWebsitePreview
          ? 'Preview only — submissions disabled'
          : isSubmitting
          ? 'Saving your request…'
          : securityStatus === 'loading'
            ? 'Preparing secure form…'
            : securityStatus === 'challenge'
              ? 'Complete security check above'
              : 'Submit request'}
      </button>
    </form>
  );
}
