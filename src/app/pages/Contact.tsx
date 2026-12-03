'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { StructuredData, contactPageSchema, getBreadcrumbSchema } from '@/app/components/StructuredData';
import { LeadCaptureForm } from '@/app/components/LeadCaptureForm';
import { ChapterMarker } from '@/app/components/story/StoryKit';
import { BODY, H1, H2, HEAD, INNER, LEAD, MUTED, PAGE_BG, QUIET_BUTTON, RULE } from '@/app/components/story/tokens';
import '@/app/components/story/story.css';
import { ASSESSMENT_HUBSPOT_FORM_ID } from '@/app/pages/CampaignMarketplaceAssessment';
import { siteConfig } from '@/site/site-config';

/*
 * Contact page (Dec 3 2026, Brex): the one place on the site to reach Epic, linked from the navbar button and the
 * footer. Leads come in through the HubSpot form (the same form as the assessment page) and the team replies by
 * email. No calendar booking: Shane's Aug 14 request to drop "Book a Call" still stands.
 */

const nextSteps = [
  'Our team reviews your brand, your catalog and how it sells on marketplaces today.',
  'If there is a fit, we reply by email with the next step.',
  'Nothing is booked on a calendar, and there is no obligation.',
];

export function Contact() {
  return (
    <div className={PAGE_BG}>
      <StructuredData data={contactPageSchema} />
      <StructuredData
        data={getBreadcrumbSchema([
          { name: 'Home', url: `${siteConfig.url}/` },
          { name: 'Contact', url: `${siteConfig.url}/contact` },
        ])}
      />

      <section id="contact" className="px-4 pb-24 pt-32 sm:px-6 lg:px-8">
        <div className={INNER}>
          <ChapterMarker n={1} label="Contact" />
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <h1 className={H1}>Contact Epic Global Inc.</h1>
              <p className={`${LEAD} mt-6`}>
                Tell us about your brand and our team will follow up by email. Epic Global Inc. is a
                wholesale trade partner: we buy inventory outright at a negotiated wholesale price and
                sell it on Amazon, Walmart and other marketplaces.
              </p>

              <h2 className={`${H2} mt-10 !text-2xl`}>What happens after you send the form?</h2>
              <ul className="mt-4 space-y-4">
                {nextSteps.map((step) => (
                  <li key={step} className={`flex items-start gap-3 border-t pt-4 ${RULE}`}>
                    <CheckCircle2 className={`mt-0.5 h-5 w-5 flex-shrink-0 ${HEAD}`} aria-hidden="true" />
                    <p className={`text-base leading-7 ${BODY}`}>{step}</p>
                  </li>
                ))}
              </ul>

              <p className={`mt-8 flex flex-wrap items-center gap-2 text-sm ${MUTED}`}>
                <Mail className="h-4 w-4" aria-hidden="true" />
                Prefer email?
                <a href={`mailto:${siteConfig.contactEmail}`} className={`underline underline-offset-4 ${HEAD}`}>
                  {siteConfig.contactEmail}
                </a>
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/our-model" className={QUIET_BUTTON}>
                  How the wholesale model works
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/case-studies" className={QUIET_BUTTON}>
                  Read the case studies
                </Link>
              </div>
            </div>

            <div
              id="contact-form"
              className="scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-5 text-[#101828] shadow-[0_18px_40px_-18px_rgba(0,0,0,0.35)] sm:p-6"
            >
              <div className="mb-5">
                <h2 className="text-2xl font-semibold text-slate-950">Tell us about your brand</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  A few details are enough. We read every request.
                </p>
              </div>
              <LeadCaptureForm
                formId="contact"
                hubspotFormId={ASSESSMENT_HUBSPOT_FORM_ID}
                hubspotOnPreview
                placementId="contact-page"
                successTitle="Thanks. Your message was sent."
                successMessage="Our team will review your details and reply by email."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
