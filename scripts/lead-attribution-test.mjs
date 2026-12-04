import assert from 'node:assert/strict';
import {
  captureLeadAttribution,
  cleanPageUrl,
  currentVisitAttribution,
  hubspotAttributionFields,
  leadSubmissionAttribution,
} from '../src/site/lead-attribution.ts';

class MemoryStorage {
  values = new Map();

  getItem(key) {
    return this.values.has(key) ? this.values.get(key) : null;
  }

  setItem(key, value) {
    this.values.set(key, String(value));
  }
}

const localStorage = new MemoryStorage();
const sessionStorage = new MemoryStorage();
let uuid = 0;
const landing = {
  href: 'https://www.epicglobalinc.com/campaigns/assessment?utm_source=google&utm_medium=cpc&utm_campaign=growth&gclid=click-one',
  referrer: 'https://www.google.com/',
  localStorage,
  sessionStorage,
  randomUUID: () => `uuid-${++uuid}`,
  now: () => new Date('2026-07-27T12:00:00.000Z'),
};

const captured = captureLeadAttribution(landing);
assert.equal(captured.firstTouch.url, landing.href);
assert.equal(captured.firstTouch.utmSource, 'google');
assert.equal(captured.firstTouch.utmCampaign, 'growth');
assert.equal(captured.firstTouch.gclid, 'click-one');
assert.equal(captured.firstTouch.capturedAt, '2026-07-27T12:00:00.000Z');

const submission = leadSubmissionAttribution({
  ...landing,
  href: 'https://www.epicglobalinc.com/contact?utm_source=newsletter&utm_campaign=follow-up&fbclid=click-two',
  referrer: 'https://www.epicglobalinc.com/campaigns/assessment',
  now: () => new Date('2026-07-27T12:15:00.000Z'),
});

assert.deepEqual(submission.firstTouch, captured.firstTouch, 'The original landing touch must survive later navigation.');
assert.equal(submission.lastTouch.utmSource, 'newsletter');
assert.equal(submission.lastTouch.utmCampaign, 'follow-up');
assert.equal(submission.lastTouch.fbclid, 'click-two');
assert.equal(submission.lastTouch.capturedAt, '2026-07-27T12:15:00.000Z');
assert.equal(submission.visitorId, captured.visitorId, 'Visitor identity must remain stable.');
assert.equal(submission.sessionId, captured.sessionId, 'Session identity must remain stable.');

// Dec 4 2026: a plain click to another page on the site keeps the last real source.
const internalClick = leadSubmissionAttribution({
  ...landing,
  href: 'https://www.epicglobalinc.com/our-model#how-it-works',
  referrer: 'https://www.epicglobalinc.com/contact',
  now: () => new Date('2026-07-27T12:18:00.000Z'),
});
assert.equal(internalClick.lastTouch.utmSource, 'newsletter', 'Internal navigation must not replace the last source.');

const hubspot = Object.fromEntries(hubspotAttributionFields(internalClick));
assert.deepEqual(hubspot, {
  first_source: 'google',
  first_medium: 'cpc',
  first_campaign: 'growth',
  first_landing_page: 'https://www.epicglobalinc.com/campaigns/assessment',
  last_source: 'newsletter',
});

const fromChatGpt = Object.fromEntries(hubspotAttributionFields(currentVisitAttribution({
  ...landing,
  href: 'https://www.epicglobalinc.com/contact?ref=x#form',
  referrer: 'https://chatgpt.com/',
})));
assert.equal(fromChatGpt.first_source, 'chatgpt.com');
assert.equal(fromChatGpt.first_medium, 'referral');
assert.equal(fromChatGpt.first_landing_page, 'https://www.epicglobalinc.com/contact');
assert.equal(fromChatGpt.last_source, 'chatgpt.com');

const fromSearch = Object.fromEntries(hubspotAttributionFields(currentVisitAttribution({
  ...landing, href: 'https://www.epicglobalinc.com/', referrer: 'https://www.google.com/',
})));
assert.equal(fromSearch.first_source, 'google.com');
assert.equal(fromSearch.first_medium, 'organic');

const typedIn = Object.fromEntries(hubspotAttributionFields(currentVisitAttribution({
  ...landing, href: 'https://www.epicglobalinc.com/about', referrer: '',
})));
assert.equal(typedIn.first_source, 'direct');
assert.equal(typedIn.first_medium, 'none');
assert.equal(typedIn.first_campaign, '');
assert.equal(cleanPageUrl('https://x.com/a/b?c=1#d'), 'https://x.com/a/b');

localStorage.setItem('epic.lead.first-touch', '{not-valid-json');
const repaired = captureLeadAttribution({
  ...landing,
  href: 'https://www.epicglobalinc.com/contact?msclkid=repair-click',
  now: () => new Date('2026-07-27T12:20:00.000Z'),
});
assert.equal(repaired.firstTouch.msclkid, 'repair-click', 'Malformed first-touch state must be replaced safely.');

const blockedStorage = {
  getItem() { throw new Error('storage blocked'); },
  setItem() { throw new Error('storage blocked'); },
};
const privateMode = leadSubmissionAttribution({
  ...landing,
  localStorage: blockedStorage,
  sessionStorage: blockedStorage,
  href: 'https://www.epicglobalinc.com/contact?utm_source=private',
});
assert.match(privateMode.visitorId, /^visitor-uuid-/);
assert.match(privateMode.sessionId, /^session-uuid-/);
assert.equal(privateMode.firstTouch.utmSource, 'private');
assert.equal(privateMode.lastTouch.utmSource, 'private');

console.log('Lead attribution tests passed: true landing touch, final submission touch, stable visitor/session identity, malformed-state repair, and privacy-mode fallback, last source kept across site clicks, and the HubSpot source fields.');
