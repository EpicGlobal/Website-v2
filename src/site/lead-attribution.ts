export interface LeadAttributionTouch {
  url: string;
  referrer: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmTerm: string;
  utmContent: string;
  gclid: string;
  fbclid: string;
  msclkid: string;
  capturedAt: string;
}

interface LeadAttributionContext {
  href: string;
  referrer: string;
  localStorage: Pick<Storage, 'getItem' | 'setItem'>;
  sessionStorage: Pick<Storage, 'getItem' | 'setItem'>;
  randomUUID: () => string;
  now: () => Date;
}

const VISITOR_KEY = 'epic.lead.visitor';
const SESSION_KEY = 'epic.lead.session';
const FIRST_TOUCH_KEY = 'epic.lead.first-touch';
/** Dec 4 2026 (Brex): the latest visit that came from somewhere (UTMs, a click ID or an outside referrer). Plain
 * page-to-page clicks on the site don't replace it, so "last source" is the visit that led to the form. */
const LAST_TOUCH_KEY = 'epic.lead.last-touch';

function browserContext(): LeadAttributionContext {
  return {
    href: window.location.href,
    referrer: document.referrer || '',
    localStorage: window.localStorage,
    sessionStorage: window.sessionStorage,
    randomUUID: () => crypto.randomUUID(),
    now: () => new Date(),
  };
}

function storageId(
  storage: Pick<Storage, 'getItem' | 'setItem'>,
  key: string,
  prefix: string,
  randomUUID: () => string,
) {
  const existing = storage.getItem(key);
  if (existing) return existing;
  const created = `${prefix}-${randomUUID()}`;
  storage.setItem(key, created);
  return created;
}

function touch(context: LeadAttributionContext): LeadAttributionTouch {
  const query = new URL(context.href).searchParams;
  return {
    url: context.href,
    referrer: context.referrer,
    utmSource: query.get('utm_source') || '',
    utmMedium: query.get('utm_medium') || '',
    utmCampaign: query.get('utm_campaign') || '',
    utmTerm: query.get('utm_term') || '',
    utmContent: query.get('utm_content') || '',
    gclid: query.get('gclid') || '',
    fbclid: query.get('fbclid') || '',
    msclkid: query.get('msclkid') || '',
    capturedAt: context.now().toISOString(),
  };
}

function storedFirstTouch(context: LeadAttributionContext, fallback: LeadAttributionTouch) {
  const stored = context.localStorage.getItem(FIRST_TOUCH_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored) as Partial<LeadAttributionTouch>;
      if (parsed && typeof parsed.url === 'string' && typeof parsed.capturedAt === 'string') {
        return parsed as LeadAttributionTouch;
      }
    } catch {
      // Replace malformed client-side state with a valid, bounded first touch.
    }
  }
  context.localStorage.setItem(FIRST_TOUCH_KEY, JSON.stringify(fallback));
  return fallback;
}

function hostOf(address: string) {
  try {
    return new URL(address).hostname.toLowerCase().replace(/^www\./, '');
  } catch {
    return '';
  }
}

/** The referrer's host when it is another site, else ''. */
function outsideReferrerHost(t: LeadAttributionTouch) {
  const referrerHost = hostOf(t.referrer);
  return referrerHost && referrerHost !== hostOf(t.url) ? referrerHost : '';
}

/** True when this touch says where the visit came from (campaign tags, an ad click or another site). */
function isAttributable(t: LeadAttributionTouch) {
  return Boolean(t.utmSource || t.utmMedium || t.utmCampaign || t.gclid || t.fbclid || t.msclkid || outsideReferrerHost(t));
}

function readTouch(storage: Pick<Storage, 'getItem'>, key: string) {
  const stored = storage.getItem(key);
  if (!stored) return null;
  try {
    const parsed = JSON.parse(stored) as Partial<LeadAttributionTouch>;
    return parsed && typeof parsed.url === 'string' && typeof parsed.capturedAt === 'string'
      ? parsed as LeadAttributionTouch
      : null;
  } catch {
    return null;
  }
}

function storedLastTouch(context: LeadAttributionContext, current: LeadAttributionTouch) {
  if (isAttributable(current)) {
    context.localStorage.setItem(LAST_TOUCH_KEY, JSON.stringify(current));
    return current;
  }
  const stored = readTouch(context.localStorage, LAST_TOUCH_KEY);
  if (stored) return stored;
  context.localStorage.setItem(LAST_TOUCH_KEY, JSON.stringify(current));
  return current;
}

export function captureLeadAttribution(context: LeadAttributionContext = browserContext()) {
  const landingTouch = touch(context);
  try {
    return {
      visitorId: storageId(context.localStorage, VISITOR_KEY, 'visitor', context.randomUUID),
      sessionId: storageId(context.sessionStorage, SESSION_KEY, 'session', context.randomUUID),
      firstTouch: storedFirstTouch(context, landingTouch),
      lastTouch: storedLastTouch(context, landingTouch),
    };
  } catch {
    // Strict privacy modes can disable browser storage. Keep this visit usable
    // with ephemeral identifiers without weakening the intake contract.
    return {
      visitorId: `visitor-${context.randomUUID()}`,
      sessionId: `session-${context.randomUUID()}`,
      firstTouch: landingTouch,
      lastTouch: landingTouch,
    };
  }
}

export function leadSubmissionAttribution(context: LeadAttributionContext = browserContext()) {
  return captureLeadAttribution(context);
}

const SEARCH_ENGINES = ['google.', 'bing.com', 'duckduckgo.com', 'yahoo.', 'search.brave.com', 'ecosia.org', 'baidu.com', 'yandex.'];

/** Where a touch came from: utm_source, else the ad network of a click ID, else the referring site, else "direct". */
export function touchSource(t: LeadAttributionTouch) {
  if (t.utmSource) return t.utmSource;
  if (t.gclid) return 'google';
  if (t.msclkid) return 'bing';
  if (t.fbclid) return 'facebook';
  return outsideReferrerHost(t) || 'direct';
}

/** How it came: utm_medium, else "cpc" for ad clicks, "organic" for search engines, "referral" for other sites, "none". */
export function touchMedium(t: LeadAttributionTouch) {
  if (t.utmMedium) return t.utmMedium;
  if (t.gclid || t.msclkid || t.fbclid) return 'cpc';
  const host = outsideReferrerHost(t);
  if (!host) return 'none';
  return SEARCH_ENGINES.some((engine) => host.includes(engine)) ? 'organic' : 'referral';
}

/** The page address without its query string or #fragment (Jorgen, Dec 4 2026: HubSpot gets the clean URL). */
export function cleanPageUrl(address: string) {
  try {
    const parsed = new URL(address);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return address.split(/[?#]/)[0];
  }
}

/** The five HubSpot attribution properties (hidden fields on the website inquiry form), as [name, value] pairs. */
export function hubspotAttributionFields(attribution: { firstTouch: LeadAttributionTouch; lastTouch: LeadAttributionTouch }) {
  const { firstTouch, lastTouch } = attribution;
  return [
    ['first_source', touchSource(firstTouch)],
    ['first_medium', touchMedium(firstTouch)],
    ['first_campaign', firstTouch.utmCampaign],
    ['first_landing_page', cleanPageUrl(firstTouch.url)],
    ['last_source', touchSource(lastTouch)],
  ] as [string, string][];
}

/** Attribution for one submission without reading or writing browser storage (visitor declined optional tracking). */
export function currentVisitAttribution(context: LeadAttributionContext = browserContext()) {
  const current = touch(context);
  return { firstTouch: current, lastTouch: current };
}

export type { LeadAttributionContext };
