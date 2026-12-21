---
title: "How Do You Use the Amazon Search Term Report to Improve Campaigns?"
seoTitle: "How to Use the Amazon Search Term Report"
summary: "How to mine the Amazon search term report: promote converting terms to exact match, negate waste, and keep campaigns from competing."
seoDescription: "Review the Amazon search term report weekly: move converting terms to exact match, negate wasted clicks, and set click thresholds from your conversion rate."
category: "Advertising Operations"
pillar: "Advertise"
marketplace: ["Amazon"]
type: "Playbook"
difficulty: "Advanced"
updated: 2026-12-21
tags: ["search terms", "keywords", "harvesting", "optimization"]
related: ["campaign-structure-playbook", "creative-testing-loop", "ad-account-rebuild-checklist", "kpi-glossary"]
featured: false
order: 12
status: review
---

Search term harvesting means reviewing the Amazon search term report on a fixed schedule, moving terms that convert profitably into their own exact-match targets, and adding terms that spend without converting as negatives. Done weekly, it moves budget toward proven demand and away from waste, which is how most accounts improve efficiency without simply cutting spend. It works best on a clean [campaign structure](/knowledge-base/campaign-structure-playbook), and the metrics it uses (ACoS, ROAS, conversion rate) are defined in the [Marketplace KPI Glossary](/knowledge-base/kpi-glossary).

## What is the Amazon search term report?

The Amazon search term report (for Sponsored Products and Sponsored Brands) shows the actual words shoppers typed, or the ASINs they were viewing, when your ad was shown and clicked, mapped to the keyword or target that triggered it. Your keyword "protein powder" in broad match might match searches like "vanilla protein powder for women" or "protein shaker." The report shows which of those produced sales and which only cost money.

You can download it from the Sponsored Products reports in Amazon Ads. Pull it for a window long enough to have meaningful clicks, typically the last 30 to 60 days for discovery campaigns. Leave out the most recent few days, because sales are attributed with a delay and recent terms look worse than they are.

## How do you decide what to do with each term?

Set thresholds before you open the report, based on your product's price, margin and conversion rate, then tag every term with one action. A simple decision table:

| What the term shows | Action |
|---|---|
| Orders at or below target ACoS, with repeat conversions | **Promote:** add as exact match in a performance campaign; add negative exact in the source campaign |
| Orders but ACoS above target | **Optimize:** keep, lower the bid, or check the listing for a relevance gap |
| Clicks past your threshold, zero orders, clearly irrelevant | **Negate:** negative exact (or negative phrase if the root word is the problem) |
| Clicks past your threshold, zero orders, relevant | **Investigate:** check price, images and reviews vs. the search results page before cutting |
| Few clicks so far | **Wait:** not enough data yet |
| ASIN (product target) that converts | **Promote:** add to a product targeting campaign |

**Setting the "clicks with no order" threshold:** act after roughly 2x the clicks you'd expect per order. At a 10% conversion rate you expect one order per 10 clicks, so about 20 clicks with no order is a signal to act. At 5%, wait for about 40. Adjust to your own numbers.

### Worked example (illustrative numbers, not Epic results)

A product converts at about 10%, so the threshold is about 20 clicks, and the target ACoS is 30%.

| Search term | Clicks | Orders | ACoS | Action |
|---|---|---|---|---|
| insulated water bottle 32 oz | 48 | 7 | 22% | Promote to exact match; negative exact in the source campaign |
| kids water bottle | 31 | 2 | 48% | Optimize: lower the bid and check whether the listing fits the search |
| water bottle replacement lid | 24 | 0 | No sales | Negate: negative phrase "replacement lid" |

## What is the step-by-step harvesting routine?

The routine is eight steps: download, sort by spend, tag, promote, isolate, negate, log and review. Each step is below.

1. **Download the report** for the discovery campaigns (auto, broad, phrase) and the product targeting campaigns.
2. **Sort by spend.** Start with the terms that cost the most; they matter most.
3. **Tag each term** using the decision table: promote, optimize, negate, investigate, wait.
4. **Promote winners.** Add each to an exact-match ad group in the right performance campaign at a bid near its recent cost per click.
5. **Isolate them.** Add the same term as negative exact in the discovery campaign it came from, so the two campaigns stop competing for the same search.
6. **Negate waste.** Use negative exact for one bad query; negative phrase when a word makes every query irrelevant (for example "used," "replacement part," or a different product type).
7. **Log the changes.** Record date, term, action and reason so you can check results later and undo mistakes.
8. **Review in two to four weeks.** Check that promoted terms hold their conversion rate at the new bid.

## What mistakes should you avoid?

The most costly mistakes are negating relevant terms too early, negating too broadly, and promoting a term without isolating it. The full list:

- **Negating too early.** Cutting a relevant term after a handful of clicks throws away future buyers.
- **Using negative phrase too broadly.** Negating "free" may be fine; negating "protein" in a protein account is not.
- **Forgetting to isolate.** Promoting a term without negating it in the source campaign means you bid against yourself.
- **Negating your own brand.** Branded searches belong in brand defense, not on a negative list.
- **Judging by ACoS alone.** A term with a high ACoS but a strong new-to-brand share or high ranking value can be worth keeping for a launch period. Decide on purpose. TACoS (ad spend ÷ total sales) shows whether harvesting is lifting organic sales too; see the [KPI Glossary](/knowledge-base/kpi-glossary).
- **Ignoring the listing.** If a relevant term never converts, the problem may be the price, the main image or the reviews, not the keyword. A [creative testing loop](/knowledge-base/creative-testing-loop) can fix that.

## What should a weekly search term review cover?

A weekly search term review should cover the download, thresholds, promotions, negatives, product targets, the change log and last cycle's results. Use this as a checklist:

- Search term report downloaded for discovery and product targeting campaigns, leaving out the most recent few days
- Thresholds set from current conversion rate and target ACoS
- Winners added as exact match and negated at the source
- Irrelevant terms added as negative exact or phrase
- Converting competitor and complementary ASINs added to product targeting
- Change log updated
- Last cycle's promoted terms reviewed

## How does Epic handle search term harvesting?

Epic Global Inc. is a wholesale trade partner and authorized Amazon reseller. We buy the brand's inventory at a negotiated wholesale price and, under our standard model, pay for the advertising ourselves, so every wasted click is our own cost. That is why search term harvesting is a standing weekly task.

## Frequently asked questions

### Where do I download the Amazon search term report?

In Amazon Ads, open the Sponsored Products reports and choose the search term report. Pick a date range of about 30 to 60 days and leave out the most recent few days.

### How often should I harvest search terms?

Weekly for active accounts. Smaller accounts with low click volume can do it every two weeks.

### Should I remove a keyword from the auto campaign after harvesting it?

You cannot remove a term from an auto campaign, but you can add it as a negative exact so the exact-match campaign handles it.

### What is the difference between negative exact and negative phrase?

Negative exact blocks one specific search. Negative phrase blocks any search containing that phrase, so use it carefully.

### Does this work on Walmart?

Walmart Connect also reports search terms and supports negative keywords; menus and match options differ, so check Walmart's current help pages.
