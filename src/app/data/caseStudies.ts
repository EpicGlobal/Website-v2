import type { StaticImageData } from 'next/image';
import suteraLogo from '@/assets/sutera-logo.png';

/*
 * Every case study lives here, one object each. The Case Studies gallery, each study's own page
 * (/case-studies/<slug>), the sitemap and the homepage cards all read from this list.
 *
 * Adding a study: copy an entry, fill it from the brand's report, set status to 'review' while the designated Epic
 * reviewer and the brand check it, then 'published' once both approve. Only 'published' studies appear anywhere on
 * the site. The page says "Prepared by the Epic team"; it names no reviewer (none is recorded for case studies).
 *
 * Rules (Kevin's facts, Glen Nov 9): never put internal figures here (wholesale % or purchase price as a
 * share of retail, payment terms, revenue, SKU counts). Mark estimates as estimates. Leave a field out
 * rather than guess (for example a measurement period the report doesn't state).
 */

export type CaseStudyStatus = 'draft' | 'review' | 'approved' | 'published';

/** The four parts of Epic's model, used as the study's service tags. */
export type Pillar = 'Buy' | 'Sell' | 'Advertise' | 'Protect';

export type Metric = {
  value: string;
  label: string;
  note: string;
  /**
   * measured: from account data. estimate: a projection derived from it. offer: from the terms Epic offered (not a
   * sales result). The note must say so for estimate and offer (the page adds "Estimate." for estimates).
   */
  basis?: 'measured' | 'estimate' | 'offer';
};

/** Per-item change chart (one bar per product), drawn from the brand report's chart. */
export type ChangeChart = {
  kind: 'change';
  title: string;
  unit: '%';
  /** Whether a fall (fees) or a rise (conversion) is the good direction; sets the bar colors. */
  better: 'down' | 'up';
  items: readonly { label: string; value: number }[];
  caption: string;
};

/** Side-by-side comparison chart (for example net revenue per unit, before vs after). */
export type CompareChart = {
  kind: 'compare';
  title: string;
  unit: '$';
  series: readonly [string, string];
  items: readonly { label: string; values: readonly [number, number] }[];
  caption: string;
};

export type Table = {
  title: string;
  columns: readonly [string, string, string];
  rows: readonly (readonly [string, string, string])[];
};

export type Workstream = {
  title: string;
  actions: readonly { label: string; text: string }[];
  result?: string;
  resultBullets?: readonly string[];
  chart?: ChangeChart | CompareChart;
  table?: Table;
};

export type Testimonial = {
  /** Exact words, as approved. Never edit the meaning. */
  quote: string;
  name: string;
  title: string;
  company: string;
  relationship: string;
  /** Date the speaker approved publication (YYYY-MM-DD). No date, no quote on the site. */
  approvedOn: string;
};

export type CaseStudy = {
  slug: string;
  status: CaseStudyStatus;
  /** Brand name, or an approved anonymous descriptor such as "Auto Parts Brand". */
  brand: string;
  anonymous: boolean;
  logo?: { src: StaticImageData; approved: boolean };
  title: string;
  /** One line under the title: the outcome in plain words. */
  dek: string;
  seoTitle: string;
  seoDescription: string;
  industry: string;
  marketplaces: readonly string[];
  region: string;
  pillars: readonly Pillar[];
  glance: { problem: string; did: string; result: string };
  metrics: readonly Metric[];
  challenges: readonly { title: string; text: string }[];
  workstreams: readonly Workstream[];
  results: readonly string[];
  /** Where the numbers come from and what period they cover, in plain words. */
  evidence: { source: string; period?: string; notes?: readonly string[] };
  testimonial?: Testimonial;
  /** Our pages that explain the work in this study. */
  related: readonly { href: string; label: string }[];
  featured?: boolean;
  /** YYYY-MM-DD. Leave out until the study goes live. */
  published?: string;
  updated?: string;
};

export const caseStudies: readonly CaseStudy[] = [
  {
    slug: 'sutera-amazon-fees-conversion-brand-defense',
    status: 'published',
    published: '2026-12-15',
    brand: 'Sutera',
    anonymous: false,
    logo: { src: suteraLogo, approved: true },
    title: 'Sutera: Lower Fees, Higher Conversion, Branded Search Won Back',
    dek: 'How Epic cut FBA fees on 18 of 21 products, lifted conversion in A/B tests and took back Sutera’s branded search on Amazon. Disclosure: Sutera is owned by members of Epic’s leadership. It is not owned by Epic Global Inc.',
    seoTitle: 'Sutera Case Study: Lower Amazon FBA Fees',
    seoDescription:
      'How Epic Global cut FBA fees on 18 of 21 Sutera products, lifted conversion an average 21% in successful A/B tests and won back branded search on Amazon.',
    industry: 'Home & Bath',
    marketplaces: ['Amazon US'],
    region: 'United States',
    pillars: ['Sell', 'Advertise', 'Protect'],
    glance: {
      problem: 'High FBA fees, untested listings, and larger mattress and bedding brands taking its branded search.',
      did: 'Cut fulfillment fees, rebuilt and A/B tested the listings, and ran branded-search ads.',
      result: 'Lower FBA fees on 18 of 21 products, +21% conversion in successful A/B tests, and branded search won back.',
    },
    metrics: [
      { value: '18 of 21', label: 'Products now pay lower FBA fees', note: 'Average fee change across the catalog: -2.9%', basis: 'measured' },
      { value: '+21%', label: 'More shoppers buying', note: 'Average conversion lift of the 6 winning listing tests (e.g. 10.0% to 12.1%)', basis: 'measured' },
      { value: '6 of 6', label: 'Products show up when shoppers search "Sutera"', note: 'Plus a Sutera Sponsored Brand ad at the top', basis: 'measured' },
      { value: '98.97%', label: 'Buy Box share', note: 'Up 8.17 points from 90.80% (Dec 2025 to Aug 2026 vs. the same months a year earlier)', basis: 'measured' },
      { value: '+11 weeks', label: 'Of extra sales a year', note: '21% more buyers from the same traffic on the tested products is about 11 extra weeks of sales', basis: 'estimate' },
    ],
    challenges: [
      {
        title: 'High FBA fees were eating the margin',
        text: 'Inefficient packaging, storage and fulfillment kept Sutera’s FBA fees high and eroded profit on every unit.',
      },
      {
        title: 'Listings were never tested',
        text: 'No A/B tests, no video, too few secondary images and copy that wasn’t built around what shoppers search for.',
      },
      {
        title: 'Competitors owned Sutera’s own name',
        text: 'Larger bedding brands ranked high on searches for Sutera, taking sales from shoppers already looking for the brand.',
      },
    ],
    workstreams: [
      {
        title: 'Fulfillment optimization',
        actions: [
          { label: 'Packaging', text: 'Reduced product dimensions and packaging materials to lower FBA fees, without hurting product protection.' },
          { label: 'Inventory', text: 'Tightened inventory planning to avoid overstock and long-term storage fees.' },
        ],
        result:
          'Per-unit FBA fulfillment and shipping fees fell on 18 of the 21 products in Sutera’s Amazon catalog (86%), an average change of -2.9%.',
        chart: {
          kind: 'change',
          title: 'Change in per-unit FBA fulfillment and shipping fee, by product',
          unit: '%',
          better: 'down',
          items: [
            { label: '1', value: -4.4 }, { label: '2', value: -4.3 }, { label: '3', value: -2.9 },
            { label: '4', value: -4.1 }, { label: '5', value: -5.3 }, { label: '6', value: -1.2 },
            { label: '7', value: -3.7 }, { label: '8', value: -3.6 }, { label: '9', value: -2.7 },
            { label: '10', value: -10.9 }, { label: '11', value: 1.8 }, { label: '12', value: -5.8 },
            { label: '13', value: 1.7 }, { label: '14', value: -1.3 }, { label: '15', value: -2.8 },
            { label: '16', value: -2.4 }, { label: '17', value: 5.9 }, { label: '18', value: -4.5 },
            { label: '19', value: -3.8 }, { label: '20', value: -4.4 }, { label: '21', value: -2.3 },
          ],
          caption: 'All 21 products in the catalog. Fee when Epic took over the account vs. after the changes. Lower is better.',
        },
      },
      {
        title: 'Listing optimization and A/B testing',
        actions: [
          { label: 'Keywords', text: 'Rebuilt titles, bullet points and descriptions around high-converting search terms.' },
          {
            label: 'Video',
            text: 'Added product videos made for Sutera’s actual buyers (mostly male, millennial and Gen Z, high-income) instead of typical bed-and-bath marketing.',
          },
          { label: 'Images and copy', text: 'Added secondary images and A/B tested images and copy. Tests that lowered conversion were not applied.' },
        ],
        result: '6 of the top 10 products by sales had a successful test, with an average conversion lift of 21% (for example, from 10.0% to 12.1%).',
        resultBullets: [
          'Estimate: that lift is about the same as adding 11 weeks of demand over a year.',
          'Testing continues with images, video, A+ content and titles.',
        ],
        chart: {
          kind: 'change',
          title: 'Change in conversion rate, optimized vs. inherited listing',
          unit: '%',
          better: 'up',
          items: [
            { label: '1', value: -8.2 }, { label: '2', value: 7.5 }, { label: '3', value: 9.9 },
            { label: '4', value: -20.4 }, { label: '5', value: 21.7 }, { label: '6', value: -17.7 },
            { label: '7', value: 22.1 }, { label: '8', value: 22.6 }, { label: '9', value: 44.3 },
            { label: '10', value: -10.5 },
          ],
          caption: 'Top 10 products by sales. Higher is better. Losing variants were not applied.',
        },
      },
      {
        title: 'Brand defense',
        actions: [
          {
            label: 'Branded-search ads',
            text: 'Ran targeted campaigns on Sutera’s own search terms, where competing brands had been showing up.',
          },
          { label: 'Marketing budget', text: 'Epic funds the marketing: advertising, promotions, Subscribe & Save, coupons and deals.' },
        ],
        result: 'A search for “Sutera” on Amazon now shows a Sutera Sponsored Brand ad and 6 of 6 Sutera products, instead of competitors. Sutera’s Buy Box share reached 98.97%, up from 90.80% before Epic took over.',
      },
    ],
    results: [
      'Lower FBA fees on 18 of 21 products, an average change of -2.9%.',
      '+21% average conversion on successful A/B tests (6 of the top 10 products).',
      'Branded search back with the brand: a Sutera ad and 6 of 6 Sutera products for “Sutera”.',
      'Buy Box share of 98.97%, up 8.17 points from 90.80%.',
      'Fee savings go back into advertising for the brand.',
    ],
    evidence: {
      source: 'Sutera’s Amazon seller account data, from Epic’s case study report.',
      notes: [
        'Fee changes compare each product’s fee when Epic took over the account with the fee after the changes.',
        'Buy Box share is Amazon’s featured offer percentage from Seller Central Business Reports: Dec 7, 2025 to Aug 29, 2026, compared with Dec 7, 2024 to Aug 29, 2025 (Epic took over on Aug 30, 2025).',
        'The fee and A/B test figures come from Epic’s case study report, which does not state the dates of the measurement period.',
      ],
    },
    related: [
      { href: '/our-model', label: 'How the Buy-Sell-Advertise-Protect model works' },
      { href: '/intelligence', label: 'How Epic tests and optimizes listings' },
      { href: '/knowledge-base/how-our-model-works', label: 'How our wholesale model works' },
    ],
  },
  {
    slug: 'auto-parts-amazon-1p-vs-epic-3p',
    status: 'published',
    published: '2026-12-15',
    brand: 'Auto Parts Brand',
    anonymous: true,
    title: 'Auto Parts Brand: Amazon 1P vs Epic 3P',
    dek: 'What a brand nets per unit when Amazon buys as a 1P retailer, compared with Epic buying the inventory and paying the Amazon fees.',
    seoTitle: 'Amazon 1P vs 3P: Auto Parts Case Study',
    seoDescription:
      'An auto parts brand compared its Amazon 1P results with Epic Global’s 3P offer: projected 159% more net revenue per unit on one brake kit, 53% on another.',
    industry: 'Automotive Parts',
    marketplaces: ['Amazon US'],
    region: 'United States',
    pillars: ['Buy', 'Sell'],
    glance: {
      problem: 'Thin margins and unpredictable fees under Amazon 1P.',
      did: "Compared the brand's 1P results with Epic's 3P offer: Epic buys the inventory and pays the Amazon fees.",
      result: "Under Epic's offer, the brand's net revenue per unit is projected to be 159% higher on one brake kit and 53% higher on another than under 1P. These are projections from the offer, not actual sales results.",
    },
    metrics: [
      { value: '+159%', label: 'Projected net revenue per unit', note: 'Escalade brake kit, based on Epic’s offer vs. 1P', basis: 'offer' },
      { value: '+53%', label: 'Projected net revenue per unit', note: 'Civic brake kit, based on Epic’s offer vs. 1P', basis: 'offer' },
      { value: 'None', label: 'Amazon fees paid by the brand', note: 'Epic pays fees, chargebacks and co-op', basis: 'offer' },
    ],
    challenges: [
      {
        title: 'Low net margin under 1P',
        text: 'As an Amazon 1P vendor, the brand absorbed nearly all Amazon-imposed fees and kept only a thin share of the retail price.',
      },
      {
        title: 'Fees that were hard to predict',
        text: 'Chargebacks, co-op and other Amazon costs made true profit hard to forecast.',
      },
      {
        title: 'Little left after cost of goods',
        text: 'With high manufacturing costs, that thin margin left the brand very little profit.',
      },
    ],
    workstreams: [
      {
        title: 'Comparing the two models',
        actions: [
          {
            label: '1P',
            text: 'Amazon buys the inventory, but the brand pays nearly all of Amazon’s fees, chargebacks and co-op out of that price.',
          },
          {
            label: 'Epic 3P',
            text: 'Epic buys the inventory at a negotiated wholesale price, sells it on its own Amazon seller account and pays the Amazon fees.',
          },
        ],
        result:
          'The question is simple: what does the brand actually keep per unit after fees? For the two brake kits below, Epic’s offer leaves the brand more per unit than its 1P results. Exact per-unit prices are confidential and not shown.',
        table: {
          title: 'Brand net revenue per unit: Amazon 1P vs Epic’s 3P offer',
          columns: ['', 'Amazon 1P', 'Epic 3P offer'],
          rows: [
            ['Amazon fees, chargebacks and co-op', 'Paid by the brand', 'Paid by Epic'],
            ['Brake kit (2015–2020 Escalade, Silverado, Suburban, Sierra, Yukon)', 'Baseline', '+159% per unit'],
            ['Front and rear brake kit (2016–2021 Honda Civic)', 'Baseline', '+53% per unit'],
          ],
        },
      },
    ],
    results: [
      'Escalade brake kit: under Epic’s offer, brand net revenue per unit is projected to be 159% higher than under 1P.',
      'Civic brake kit: under Epic’s offer, brand net revenue per unit is projected to be 53% higher than under 1P.',
      'The brand pays no Amazon fees, chargebacks or co-op costs on what Epic buys.',
      'A predictable price per unit instead of fees that change month to month.',
    ],
    evidence: {
      source: 'The brand’s Amazon 1P figures for two products, compared with Epic’s 3P offer for the same products, from Epic’s 1P vs 3P financial breakdown.',
      notes: [
        'These percentages compare an offer with past 1P results; they are not measured sales results.',
        'Per-unit prices are confidential (they include Epic’s wholesale purchase price), so only the percentage change is shown.',
        'Two products only; other products and brands will differ.',
        'The report does not state the dates of the comparison.',
      ],
    },
    related: [
      { href: '/our-model', label: 'How Epic buys inventory and pays the marketplace costs' },
      { href: '/knowledge-base/why-epic-isnt-an-agency', label: 'Epic vs an agency vs an aggregator' },
      { href: '/knowledge-base/amazon-1p-vs-3p', label: 'Amazon 1P vs 3P explained' },
    ],
  },
  {
    // Draft (Dec 2, 2026) from Jorgen's "Case Study 10 - Conquesting" PDF, public-safe version.
    // Left out on purpose: the brand's Amazon sales in dollars (Epic revenue), every dollar ad figure (CAC, LTV,
    // order value: together with the counts they reveal spend and sales), the competitor-by-competitor table, and
    // anything that identifies the brand. Needs Darren's OK and the brand's approval before 'review'/'published'.
    slug: 'premium-skincare-amazon-conquesting-new-customers',
    status: 'published',
    published: '2026-12-15',
    brand: 'Premium Skincare Brand',
    anonymous: true,
    title: 'Premium Skincare Brand: Winning New Customers on Competitors’ Pages',
    dek: 'How Epic measured what each ad placement really costs to win a new customer, then scaled the one that worked: competing products’ pages on Amazon.',
    seoTitle: 'Amazon Conquesting: Skincare Case Study',
    seoDescription:
      'How Epic Global used Amazon Marketing Cloud to find where new customers come from, then won 2,701 on competitors’ pages at 9.4x first-year LTV/CAC.',
    industry: 'Beauty & Skincare',
    marketplaces: ['Amazon US'],
    region: 'United States',
    pillars: ['Sell', 'Advertise'],
    featured: true,
    glance: {
      problem: 'More than 4 in 5 new customers from the brand’s ads were already looking for it, and standard ad reports didn’t show it.',
      did: 'Measured the cost per new customer for every search term and product page, then scaled ads on competing products’ pages.',
      result: '2,701 new customers won on competitors’ pages, worth 9.4 times what they cost to win in their first year.',
    },
    metrics: [
      { value: '2,701', label: 'New customers won on competitors’ pages', note: 'New to the brand on Amazon in the past 12 months', basis: 'measured' },
      { value: '9.4x', label: 'First-year LTV/CAC', note: 'First-year sales per new customer vs. ad cost to win them', basis: 'measured' },
      { value: '23x', label: 'Lower cost per new customer', note: 'Competitors’ product pages vs. searches for competitors’ brand names', basis: 'measured' },
      { value: '8.4x', label: 'Growth in new-to-brand customers', note: 'From 3,379 by June 2025 to 28,426 by June 2026', basis: 'measured' },
    ],
    challenges: [
      {
        title: 'Ads mostly reached people who already knew the brand',
        text: 'More than 4 in 5 new customers from the brand’s Amazon ads were already searching for it by name.',
      },
      {
        title: 'Reaching everyone else was expensive',
        text: 'Ads aimed at shoppers who didn’t know the brand cost far more per new customer, and a blended return on ad spend hid it.',
      },
      {
        title: 'Standard reports couldn’t show the difference',
        text: 'Amazon’s usual ad reports don’t show which placements bring in customers who are new to the brand.',
      },
    ],
    workstreams: [
      {
        title: 'Measuring the cost of a new customer by placement',
        actions: [
          {
            label: 'Amazon Marketing Cloud',
            text: 'Measured the cost per new customer (CAC) and first-year value (LTV) for each of 258,518 search terms and product pages.',
          },
          {
            label: 'What it showed',
            text: 'Competing products’ pages won new customers at a fraction of the cost of searches for competitors’ names or for the category.',
          },
        ],
        result:
          'Competitors’ product pages cost more than 23 times less per new customer than bidding on competitors’ brand names in search. Category searches cost about as much as the competitor-name searches.',
        table: {
          title: 'Who each placement reached, and what it returned',
          columns: ['Where the ad appeared', 'Who it reached', 'First-year LTV/CAC'],
          rows: [
            ['Searches for the brand by name', 'Existing fans', '14.3x'],
            ['Competing products’ pages', 'New to the brand', '9.4x'],
            ['Searches for a competitor’s brand name', 'New to the brand', '0.4x'],
            ['General category searches', 'New to the brand', '0.4x'],
          ],
        },
      },
      {
        title: 'Scaling the right product on the right page',
        actions: [
          { label: 'Lash serum', text: 'Shown on the pages of leading lash serums, where shoppers already wanted a lash serum.' },
          { label: 'Eye cream', text: 'Shown on the pages of department-store and drugstore eye creams.' },
        ],
        result:
          'The lash serum brought the highest-value new customers, so it led the campaigns. Eye cream customers reorder about twice as often, so their first-year value grows to 2.4 times their first order.',
      },
    ],
    results: [
      '2,701 new customers won on competitors’ product pages.',
      '9.4x first-year LTV/CAC on those pages; judged on the first order alone, it would have looked like 6.0x.',
      'Competitors’ pages cost more than 23 times less per new customer than bidding on competitors’ names.',
      'New-to-brand customers grew from 3,379 to 28,426 in a year.',
    ],
    evidence: {
      source: 'Amazon Marketing Cloud ad data for the brand’s US campaigns and the brand’s Amazon shipment records.',
      period: 'April 2025 to July 2026',
      notes: [
        'New customer: had not bought the brand on Amazon in the previous 12 months. CAC: ad spend divided by new customers. LTV: first-year Amazon sales per new customer (sales, not profit).',
        'Amazon does not report where every customer came from, so counts by source are minimums.',
        'Sales and ad-spend amounts are confidential, so only ratios and customer counts are shown.',
      ],
    },
    related: [
      { href: '/knowledge-base/how-our-model-works', label: 'Why Epic funds the advertising on inventory it owns' },
      { href: '/intelligence', label: 'How Epic uses data to decide where ads run' },
    ],
  },
];

/** Studies the public can see, featured first. */
export const publishedCaseStudies = caseStudies
  .filter((study) => study.status === 'published')
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));

export function getCaseStudy(slug: string) {
  return publishedCaseStudies.find((study) => study.slug === slug);
}

/** Old on-page anchors (homepage links, shared links) mapped to each study's own page. */
export const legacyAnchors: Record<string, string> = {
  sutera: 'sutera-amazon-fees-conversion-brand-defense',
  'auto-parts-1p-vs-3p': 'auto-parts-amazon-1p-vs-epic-3p',
};

/** Newest published or updated date across the published studies: the /case-studies page's dateModified and sitemap date. */
export const caseStudiesLastUpdated = publishedCaseStudies
  .map((study) => study.updated ?? study.published ?? '')
  .sort()
  .pop() || undefined;
