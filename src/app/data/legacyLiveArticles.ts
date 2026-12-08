/**
 * Knowledge Base articles that were live on epicglobalinc.com (old site, sitemap checked Dec 8, 2026) but are
 * hidden on the new site until each one is reviewed (status draft or review, or approved with a future publishOn).
 *
 * While an article is hidden, its address sends visitors to /knowledge-base with a temporary (307) redirect instead
 * of a 404, so people and search engines arriving from the old site don't hit a missing page. As soon as the article
 * is published, the real page takes over by itself: nothing here needs to change. Remove a slug only if the article
 * is deleted for good (then add a permanent redirect in next.config instead).
 */
export const LEGACY_LIVE_ARTICLES: ReadonlySet<string> = new Set([
  'global-expansion-readiness-model',
  'listing-qa-checklist',
  'variation-strategy-basics',
  'campaign-structure-playbook',
  'search-term-harvesting-playbook',
  'creative-testing-loop',
  'reorder-point-logic-explained',
  'allocation-planning-by-region',
  'unauthorized-seller-monitoring-workflow',
  'catalog-integrity-controls',
  'weekly-executive-dashboard',
  'market-launch-checklist',
  'catalog-qa-checklist',
  'weekly-operating-cadence-doc',
  'ad-account-rebuild-checklist',
  'inventory-reorder-model-template',
  'brand-protection-escalation-template',
]);
