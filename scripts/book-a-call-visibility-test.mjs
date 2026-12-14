import assert from 'node:assert/strict';
import { access, readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const read = (file) => readFile(path.resolve(file), 'utf8');
const exists = async (file) => {
  try {
    await access(path.resolve(file));
    return true;
  } catch {
    return false;
  }
};

const [
  environment,
  siteConfig,
  navbar,
  footer,
  ctaButton,
  siteShell,
  contact,
  leadCaptureForm,
  sitemap,
  structuredData,
  privacy,
  articleContent,
  knowledgeIndex,
  llms,
  contactRouteExists,
  stickyCta,
] = await Promise.all([
  read('.env.example'),
  read('src/site/site-config.ts'),
  read('src/app/components/Navbar.tsx'),
  read('src/app/components/Footer.tsx'),
  read('src/app/components/CtaButton.tsx'),
  read('src/site/SiteShell.tsx'),
  read('src/app/pages/Contact.tsx'),
  read('src/app/components/LeadCaptureForm.tsx'),
  read('app/sitemap.ts'),
  read('src/app/components/StructuredData.tsx'),
  read('src/app/pages/Privacy.tsx'),
  // Knowledge Base articles are Markdown files now; check all of them together.
  readdir(path.resolve('content/knowledge-base')).then((files) =>
    Promise.all(files.filter((f) => f.endsWith('.md')).map((f) => read(`content/knowledge-base/${f}`))).then((all) => all.join(String.fromCharCode(10))),
  ),
  // The old static index was removed (it listed scheduled articles); it now redirects to /knowledge-base.
  exists('public/knowledge-index.html').then((present) => (present ? read('public/knowledge-index.html') : '')),
  read('content/llms.txt'),
  exists('app/contact/page.tsx'),
  read('src/app/components/StickyCtaMobile.tsx'),
]);

assert.match(environment, /^NEXT_PUBLIC_BOOK_A_CALL_ENABLED=false$/m);
assert.match(
  siteConfig,
  /bookACallEnabled:\s*process\.env\.NEXT_PUBLIC_BOOK_A_CALL_ENABLED === 'true'/,
);
assert.doesNotMatch(siteConfig, /contactPath:\s*['"]\/contact['"]/);
assert.doesNotMatch(siteConfig, /primaryCtaHref:\s*['"]\/contact/);
// Dec 14 2026 (Brex): with booking off, page buttons and the phone bar say "Contact us" and go to /contact (no calendar, no pop-up).
assert.match(ctaButton, /if \(!siteConfig\.bookACallEnabled\) \{[\s\S]{0,400}?href="\/contact"[\s\S]{0,500}?Contact us\s*<\/Link>\s*\);\s*\}/);
assert.ok(ctaButton.indexOf('<HubSpotModal') > ctaButton.indexOf('if (!siteConfig.bookACallEnabled) {'), 'The booking pop-up is only reachable after the booking-off branch has returned.');
assert.match(stickyCta, /href=\{booking \? siteConfig\.primaryCtaHref : '\/contact'\}/);
assert.match(stickyCta, /\{booking \? <HubSpotModal/);
assert.match(siteShell, /pathname === '\/contact' \? null : <StickyCtaMobile \/>/);
assert.ok(
  (navbar.match(/siteConfig\.bookACallEnabled/g) ?? []).length >= 5,
  'Navbar booking links, modal, storage, and analytics should all be gated.',
);
assert.match(
  siteShell,
  /showBookingPrompts = !isCampaignLandingPage && siteConfig\.bookACallEnabled/,
);
// Dec 3 2026 (Brex): /contact is back as a lead form with no calendar (Shane's Aug 14 request was about booking).
// It must never offer the scheduler, and the navbar links to it only while booking is off.
assert.equal(contactRouteExists, true, 'The /contact page exists.');
assert.doesNotMatch(contact, /showScheduler/);
assert.match(contact, /hubspotDirect/);
assert.match(
  leadCaptureForm,
  /showScheduler && !hubspotDirect \? <CopperlineScheduler prefill=\{submittedLead\} \/> : null/,
);
assert.match(navbar, /\) : \(\s*\/\/.*\s*<Link href="\/contact"/);
assert.match(footer, /href="\/contact"/);
assert.match(sitemap, /path:\s*'\/contact'/);
assert.doesNotMatch(privacy, /siteConfig\.contactPath|epicglobalinc\.com\/contact|contact form/i);
assert.doesNotMatch(articleContent, /href=['"]\/contact['"]|\]\(\/contact\)/);
assert.doesNotMatch(knowledgeIndex, /href=['"]\/contact['"]/);
assert.doesNotMatch(llms, /\/contact\b/);
assert.doesNotMatch(
  structuredData,
  /contactType:\s*['"]Sales['"][\s\S]{0,200}siteConfig\.contactPath/,
);
assert.doesNotMatch(structuredData, /book a call/i);

console.log(
  'Booking tests passed: booking prompts remain gated, booking-off buttons say Contact us and go to /contact, /contact is a lead form with no scheduler, and the navbar links to it only while booking is off.',
);
