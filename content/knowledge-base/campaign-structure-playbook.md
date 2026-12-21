---
title: "How Should You Structure Amazon PPC Campaigns?"
seoTitle: "Amazon PPC Campaign Structure: A Baseline Guide"
summary: "How to build a baseline Amazon ads structure with campaigns by objective, match type and SKU priority, plus naming rules and weekly checks."
seoDescription: "A good Amazon PPC campaign structure gives each campaign one job. See the baseline layout, naming rules, a sample campaign map and what to check every week."
category: "Advertising Operations"
pillar: "Advertise"
marketplace: ["Amazon", "Walmart"]
type: "Playbook"
difficulty: "Operator"
updated: 2026-12-21
tags: ["advertising", "campaigns", "structure", "ppc"]
related: ["search-term-harvesting-playbook", "creative-testing-loop", "ad-account-rebuild-checklist", "kpi-glossary", "how-our-model-works"]
featured: false
order: 11
status: review
---

A good Amazon PPC campaign structure separates campaigns by objective (discovery, performance, brand defense and competitor conquest), by match type, and by product priority, so each campaign has one job and its own budget. That separation lets you read the data cleanly, move budget to what works, and stop spend on what doesn't without affecting everything else.

This playbook covers Sponsored Products first, since that is where most spend sits for most brands, then adds Sponsored Brands and Sponsored Display. The same logic works on Walmart Connect, with different names for some settings.

## Why does campaign structure matter?

Campaign structure decides whether you can tell what is working. Amazon sets budgets and bidding strategies at the campaign level and reports at the campaign, ad group, target and [search term](/knowledge-base/search-term-harvesting-playbook) levels. If one campaign mixes auto targeting, broad keywords, exact keywords and ten unrelated products, you cannot tell which part is working, and your best keywords compete with your worst ones for the same budget.

## What does a baseline Amazon PPC campaign structure look like?

A baseline structure has separate campaigns for discovery, proven performers, brand defense and product targeting, with Sponsored Brands and Sponsored Display added on top. The table shows each campaign type's job.

| Campaign type | Objective | Targeting | Typical bidding |
|---|---|---|---|
| SP Auto | Discovery: find new search terms and ASINs | Automatic (close match, loose match, substitutes, complements) | Dynamic down only, modest bids |
| SP Broad / Phrase | Discovery with more control | Broad and phrase keywords from research | Dynamic down only |
| SP Exact (performance) | Scale proven converters | Exact keywords harvested from discovery | Down only, or up and down for top terms |
| SP Brand defense | Protect branded searches | Exact match on brand terms | Down only; low cost per click expected |
| SP Product targeting | Show on competitor and complementary pages | ASIN and category targets | Down only |
| Sponsored Brands | Top-of-search brand presence, video | Keywords or products; landing on a brand Store, a product collection or a product page | Set per campaign |
| Sponsored Display | On-page placements and retargeting | Audience and product targeting, including remarketing | Set per campaign |

## How do you build it, step by step?

Build from your product priorities outward: rank SKUs, group them, launch discovery and exact campaigns, then separate the layers with negatives.

1. **Rank your SKUs.** Sort by margin, stock depth and sales. Tier 1 products (healthy margin, deep stock, proven demand) get dedicated campaigns. Tier 2 and 3 can share campaigns by product group.
2. **Group products that share keywords.** One ad group should contain products a shopper would see as alternatives for the same search. Never mix a $10 item and a $90 item in one ad group with shared bids.
3. **Launch discovery campaigns.** One auto campaign and one broad/phrase campaign per product group.
4. **Launch exact campaigns with your known winners.** Start with your brand terms and any keywords you already know convert.
5. **Add negatives to separate the layers.** Add your exact keywords as negative exact in the discovery campaigns, so each search term is bought by one campaign on purpose.
6. **Set budgets by objective.** Performance and brand defense should not run out of budget. Discovery gets a fixed, smaller share. The right split depends on margin and goals, so set it from your target ACoS or TACoS.
7. **Set placement adjustments only with data.** After two to four weeks, compare top of search, rest of search and product page performance before raising any placement.
8. **Name everything consistently.** See the naming convention below.

## What naming convention should you use?

Use one pattern for every campaign: ad type, product group or SKU, objective, targeting, and match type, separated by hyphens. A clear name lets anyone filter the account in seconds. Examples:

- SP - Protein-Vanilla - Perf - KW - Exact
- SP - Protein-All - Disc - Auto
- SP - Brand - Defense - KW - Exact
- SB - Protein-All - Video - KW - Phrase

## What does a full campaign map look like for a small brand?

A brand with three products can run a complete structure in about eight campaigns. This example is illustrative: a brand with two Tier 1 protein powders (vanilla and chocolate) and one Tier 2 shaker bottle.

| # | Campaign name | Job |
|---|---|---|
| 1 | SP - Brand - Defense - KW - Exact | Hold the brand's own searches |
| 2 | SP - Protein-All - Disc - Auto | Find new search terms for both powders |
| 3 | SP - Protein-All - Disc - KW - Phrase | Test researched phrase and broad keywords |
| 4 | SP - Protein-Vanilla - Perf - KW - Exact | Scale proven vanilla keywords |
| 5 | SP - Protein-Chocolate - Perf - KW - Exact | Scale proven chocolate keywords |
| 6 | SP - Protein-All - Conquest - PT | Show on competitor and complementary product pages |
| 7 | SP - Shaker - Disc - Auto | Discovery for the Tier 2 product |
| 8 | SB - Protein-All - Video - KW - Phrase | Top-of-search brand video |

Every exact keyword in campaigns 1, 4 and 5 is added as negative exact in campaigns 2 and 3. As the shaker proves keywords, it gets its own exact campaign.

## Which numbers should you watch each week?

| Metric | What it tells you |
|---|---|
| ACoS (ad spend / ad sales) | Efficiency of each campaign against your margin |
| TACoS (ad spend / total sales) | Whether ads are growing the whole business or just buying sales |
| Conversion rate by target | Whether the keyword matches the product |
| Impression share / top-of-search share | How much room there is to grow on a proven term |
| Budget-capped hours | Whether good campaigns are going dark early in the day |
| Spend with no sales by target | What to cut or negate |

## What should you check every week?

Each week, move proven search terms into exact campaigns, cut waste, and make sure budget and stock are where the sales are. The [search term harvesting playbook](/knowledge-base/search-term-harvesting-playbook) covers the harvest step in detail.

- Harvest converting search terms and negate non-converting ones
- Adjust bids on targets above or below target ACoS
- Check budget-capped campaigns; move money to proven performers
- Pause ads on out-of-stock or low-stock SKUs
- Confirm the advertised listings are still active and correct

## How does Epic structure Amazon campaigns?

Epic Global Inc. is a wholesale trade partner and authorized Amazon reseller. We buy the brand's inventory at negotiated wholesale prices and, under our standard model, pay for the ads ourselves. So campaign structure is built to protect margin and sell through stock we own, not to grow billable spend. Structure is set before launch and managed weekly. Brands get a shared dashboard from day one, monthly reports and quarterly business reviews.

## FAQ

### How many campaigns should a brand have?

Enough that each has one objective and one budget: usually a handful per product group. Fewer, cleaner campaigns beat many overlapping ones.

### Should auto campaigns stay on forever?

Usually yes, at modest bids. They keep finding new search terms and ASINs as shopper behavior changes.

### What is the difference between ACoS and TACoS?

[ACoS](/knowledge-base/kpi-glossary) compares ad spend to ad-attributed sales. TACoS compares ad spend to all sales, so it shows whether ads are lifting total business.

### Do I need to bid on my own brand name?

Often yes. Competitors can bid on your brand terms, and branded clicks are usually cheap and convert well.

### How do I fix an account that already has a messy structure?

Audit it first, then migrate in stages rather than starting over. The [Amazon PPC audit checklist](/knowledge-base/ad-account-rebuild-checklist) walks through it.
