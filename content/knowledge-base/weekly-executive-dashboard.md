---
title: "Amazon Weekly KPI Dashboard: What It Should Show"
seoTitle: "Amazon Weekly KPI Dashboard: What to Track"
summary: "What belongs on a one-page weekly marketplace dashboard, with a sample layout, display rules and a build process."
seoDescription: "An Amazon weekly KPI dashboard fits on one page: sales, margin, ads, conversion, inventory and brand protection, each against target, with a sample layout."
category: "Data and Reporting"
pillar: "Sell"
type: "Deep Dive"
difficulty: "Operator"
updated: 2026-12-21
tags: ["dashboard", "reporting", "metrics", "executive", "amazon kpi dashboard"]
related: ["kpi-glossary", "weekly-operating-cadence-doc", "reorder-point-logic-explained", "epic-operational-process"]
featured: false
order: 19
status: review
---

An Amazon weekly KPI dashboard should fit on one page and answer five questions: are we growing, are we making money, is advertising pulling its weight, will we stay in stock, and is the brand protected. That means about 15 metrics, each shown against last week, the same week last year and target, plus a short list of decisions needed.

Most dashboards fail by showing too much. An executive needs the few numbers that change a decision this week, with the detail one click away.

## What should an Amazon weekly KPI dashboard include?

It should include seven sections, from sales down to the decisions needed this week. Each section holds only the few metrics that drive a decision:

1. **Sales:** total sales, units, average selling price, and the split by marketplace.
2. **Profit:** contribution margin in dollars and as a percentage. This is the most important line on the page.
3. **Advertising:** ad spend, TACoS and organic sales %.
4. **Conversion:** sessions, conversion rate (Unit Session Percentage, units ÷ sessions; the KPI Glossary's conversion rate uses orders) and Featured Offer (Buy Box) %.
5. **Inventory:** weeks of cover, in-stock rate, inbound units and SKUs at risk of stockout.
6. **Brand protection:** unauthorized offers seen (monitor only), suspected violations reported through Brand Registry, and offers below MAP (monitored).
7. **Decisions and actions:** three to five items that need an owner or approval this week.

Definitions and formulas for every metric are in the [Amazon KPI Glossary](/knowledge-base/kpi-glossary).

## What does a one-page Amazon dashboard look like?

It looks like one table: one row per metric, with the source, this week, last week, the same week last year, the target and a status word. All numbers below are made up for illustration and are not Epic results.

| Section | Metric | Where the number comes from | This week | Last week | Same week last year | Target | Status |
|---|---|---|---|---|---|---|---|
| Sales | Total sales | Business Reports (Sales and Traffic) | $84,000 | $80,500 | $66,000 | $82,000 | On track |
| Sales | Units | Business Reports (Sales and Traffic) | 2,950 | 2,860 | 2,400 | 2,900 | On track |
| Sales | Average selling price | Business Reports (Sales and Traffic) | $28.47 | $28.15 | $27.50 | $28.28 | On track |
| Profit | Contribution margin $ | Payments reports plus your own cost data | $15,100 | $15,800 | $11,200 | $16,000 | Watch |
| Profit | Contribution margin % | Payments reports plus your own cost data | 18.0% | 19.6% | 17.0% | 19.5% | Watch |
| Advertising | Ad spend | Amazon Ads console | $10,900 | $9,700 | $8,600 | $10,000 | Watch |
| Advertising | TACoS | Amazon Ads console and Business Reports | 13.0% | 12.0% | 13.0% | 12.2% | Watch |
| Advertising | Organic sales % | Amazon Ads console and Business Reports | 58% | 61% | 55% | 60% | Watch |
| Conversion | Conversion rate (Unit Session Percentage) | Business Reports (Sales and Traffic) | 11.2% | 11.0% | 10.1% | 11.0% | On track |
| Conversion | Featured Offer (Buy Box) % | Business Reports (Sales and Traffic) | 97% | 98% | 91% | 98% | Watch |
| Inventory | Weeks of cover | FBA Inventory or Restock report | 7.5 | 8.1 | 5.0 | 8 to 10 | Watch |
| Inventory | In-stock rate (SKUs) | FBA Inventory or Restock report | 96% | 97% | 88% | 98% | Watch |
| Inventory | SKUs below reorder point | FBA Inventory or Restock report and your reorder model | 3 | 1 | n/a | 0 | Act |
| Protection | Unauthorized offers seen (monitor only) | Offer monitoring on your product pages | 4 | 2 | n/a | Reviewed weekly | On track |
| Protection | Suspected violations (IP, counterfeit, policy) reported through Brand Registry | Brand Registry | 1 | 0 | n/a | Reviewed weekly | On track |
| Protection | Offers below MAP (monitored) | Offer and price monitoring | 1 | 0 | n/a | Reviewed weekly | On track |

Below the table, a short notes block explains the story in plain words. For this illustrative week: sales grew, but ad spend grew faster, so TACoS rose a point and contribution margin fell. Organic share dipped at the same time, which suggests a rank or Featured Offer issue on a top SKU. Three SKUs are below their [reorder points](/knowledge-base/reorder-point-logic-explained) and need purchase orders.

The protection rows are for awareness, not enforcement. Where applicable, Epic prices its own offers at or above the brand's MAP, but Amazon doesn't enforce MAP and no seller controls other sellers' prices, so offers below MAP are monitored and flagged to the brand. Reselling genuine product without authorization isn't by itself a violation; only suspected IP, counterfeit or policy violations are reported, with evidence, through the brand's Brand Registry with the brand's authorization, and Amazon decides the outcome.

## How should each metric be shown?

Show every metric with comparisons, a status word and a short trend, so the reader can tell at a glance whether it needs action:

- **Always with comparisons.** A number alone means nothing. Show last week, the same week last year (for seasonality) and the target.
- **With a status, not a color only.** Use words such as "On track", "Watch" and "Act" so the page reads in black and white too.
- **In dollars and percentages for profit.** Margin percentage can rise while margin dollars fall.
- **With a 4 to 13 week trend line** for the top metrics, since one week is noisy.
- **With a drill-down** to marketplace and top 10 SKUs, so the "why" is easy to find.

## What should be left off?

Leave off anything that does not change a decision this week. Common examples:

- Keyword-level ad data. That belongs in the advertising review.
- Vanity totals such as impressions with no link to sales.
- Metrics nobody owns. If a number has no owner and no action, remove it.
- Blended averages without a SKU view. An account average can hide a few SKUs losing money.

## How do you build one?

Build it from the same reports, for the same seven days, every week, then review it in a fixed meeting:

1. Pull marketplace sales, ad and inventory reports on a fixed day each week, for the same seven-day window every time.
2. Join them by SKU and marketplace in one sheet or BI tool.
3. Calculate contribution margin using actual fees, fulfillment, ads and an estimate for returns.
4. Set targets for each metric, then add status rules: "Watch" when a metric is worse than target, "Act" when it needs a decision this week.
5. Write the notes block and decisions list before the meeting, not during it.

The dashboard works best as the first step of a [weekly operating cadence](/knowledge-base/weekly-operating-cadence-doc), where Monday's review sets the week's priorities.

## How does Epic report to brands?

Brands get a shared dashboard from day one, monthly reports and quarterly business reviews. Epic Global Inc. is a wholesale trade partner and authorized Amazon reseller that buys inventory at negotiated wholesale prices, so the dashboard is also Epic's own operating view of how that stock is selling.

- Under our standard model, Epic pays for the ads, fees and fulfillment on the stock it owns, so ad efficiency and contribution margin are Epic's own numbers to manage.
- The brand protection rows come from Epic's Brand Protection Command Center, which monitors offers and reports suspected violations through the brand's Brand Registry with the brand's authorization.

## Frequently asked questions

### Why weekly and not daily?

Daily numbers are noisy and invite overreaction. Weekly is fast enough to catch problems and slow enough to show real trends. Daily alerts can still cover stockouts and [Buy Box](/knowledge-base/amazon-marketplace-glossary) loss.

### What is the single most important metric?

Contribution margin, because it shows whether sales growth is profitable after ads, fees, fulfillment and returns.

### Should the dashboard cover every marketplace?

Yes, with a total line and a row per marketplace, so a problem in one channel is not hidden by growth in another.

### How many metrics is too many?

If it does not fit on one page, it is too many. About 15 is a practical limit.
