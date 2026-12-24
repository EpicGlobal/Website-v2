/**
 * Short bios for article authors (Dec 3 2026, Brex). An article whose front matter names one of these authors shows
 * the name as a small toggle in its byline; clicking it opens the bio. The bio is in the page's HTML from the start
 * (a <details> element) and in the Article schema (author.jobTitle and author.description), so search engines and AI
 * assistants can read it. Add an author only with a bio they have approved.
 */
export type AuthorBio = {
  jobTitle: string;
  bio: string;
};

export const AUTHOR_BIOS: Record<string, AuthorBio> = {
  // Dec 18 2026 (Brex): "one of the largest third-party sellers on Amazon" removed; nothing on the site backs it up.
  // From Darren's own bio (Drive: 09 Darren Deliveries/Answers). Dec 4 2026: "one of the largest third-party sellers on
  // Amazon" is Public OK (Darren, Q14) and Epic owning Univera Brands is OK to say (Brex). The brand count stays out.
  'Darren Jensen': {
    jobTitle: 'Chief Operating Officer',
    bio: 'Darren Jensen is Chief Operating Officer of Epic Global Inc. He has spent more than 30 years as an executive in direct selling, serving as CEO, president, COO and chief sales officer. At Epic he oversees supply chain, warehousing, brand protection and international operations across North America, Europe and Asia Pacific, and he leads Univera Brands, Epic’s in-house brands division.',
  },
  // Placeholder (Brex, Dec 24 2026): title from the org chart. Gary still has to OK it before it goes live.
  'Gary Hasson': {
    jobTitle: 'VP, Brand Partnerships & Development',
    bio: 'Gary Hasson is Vice President of Brand Partnerships and Development at Epic Global Inc. Gary leads Epic’s work with its brand partners and the brand managers who support them, from onboarding through ongoing growth on Amazon and other marketplaces.',
  },
  // Brex asked for a short one (Dec 24 2026).
  'Brexton Hansen': {
    jobTitle: 'Administrative Assistant',
    bio: 'Brexton Hansen is the Administrative Assistant at Epic Global Inc. and helps with AI visibility: how Epic shows up when brands ask ChatGPT or Google for help selling on Amazon.',
  },
};
