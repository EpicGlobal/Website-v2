---
title: "How Do You Calculate a Reorder Point for Amazon?"
seoTitle: "Amazon Reorder Point Formula (With a Worked Example)"
summary: "How to calculate a marketplace reorder point from daily demand, full lead time and safety stock, with a worked example."
seoDescription: "Set your Amazon reorder point from daily demand × full lead time plus safety stock. Includes a worked example, safety stock formulas and FBA capacity tips."
category: "Inventory and Forecasting"
pillar: "Buy"
type: "Deep Dive"
difficulty: "Operator"
updated: 2026-12-21
tags: ["inventory", "reorder", "forecasting", "planning"]
related: ["inventory-reorder-model-template", "kpi-glossary"]
featured: false
order: 14
status: review
---

The reorder point formula is (average daily demand × lead time in days) + safety stock, and your Amazon reorder point is the inventory level at which you place the next purchase order, so new stock arrives before the old stock runs out. The safety stock is a buffer for demand and supply surprises.

On marketplaces, getting this right matters more than in most channels. A stockout on Amazon does not just pause sales; it can cost organic rank, ad momentum and the [Buy Box](/knowledge-base/amazon-marketplace-glossary), which take weeks to rebuild. Ordering too early ties up cash and adds storage fees.

## What is the Amazon reorder point formula?

The Amazon reorder point formula is the same one used in any inventory system: demand during the full lead time, plus safety stock. The difference on Amazon is that lead time includes every step until stock is sellable at the fulfillment center.

**Reorder point = (average daily demand × lead time in days) + safety stock**

- **Average daily demand:** units sold per day, usually a trailing 4 to 8 week average, adjusted for known events (promotions, seasonality, a new marketplace going live).
- **Lead time:** every day between deciding to order and having sellable stock at the marketplace. Not just production time.
- **Safety stock:** extra units that cover the gap when demand runs high or supply runs late.

## What counts as lead time?

Lead time is every day from deciding to order until a unit is available to buy, not just the supplier's production time. Using production time alone is the most common mistake. For marketplace selling, lead time is the sum of these steps:

1. Purchase order approval and confirmation
2. Production or pick time at the brand or factory
3. Freight to the warehouse or prep center
4. Prep, labeling and inbound shipment creation
5. Carrier transit to the marketplace fulfillment center
6. Receiving and check-in at the fulfillment center (FBA check-in can take days to weeks in busy periods)

Use the realistic number from recent shipments, not the best case. If lead time varies a lot, that variability belongs in safety stock.

## How do you calculate safety stock?

There are two common methods: a simple number of buffer days, or a statistical formula based on the service level you want. The statistical method has a version for steady lead times and one for lead times that vary.

### Simple method: days of buffer

**Safety stock = average daily demand × buffer days**. For example, 14 buffer days. This is easy to explain and fine for stable products.

### Statistical method: service level

**Safety stock = Z × standard deviation of daily demand × √(lead time in days)**

If you review and place orders only every few days or weeks (a review period), size safety stock over lead time plus review period instead: Z × σd × √(lead time + review period). The [Inventory Reorder Model Template](/knowledge-base/inventory-reorder-model-template) uses that version.

This version assumes a steady lead time. Z is set by the service level you want, meaning the share of order cycles with no stockout. Common values:

| Target service level | Z-score |
|---|---|
| 90% | 1.28 |
| 95% | 1.65 |
| 98% | 2.05 |
| 99% | 2.33 |

Higher service levels cost more inventory for each extra point of protection, so most sellers reserve 98 to 99% for their top sellers.

### When lead time varies too

If your lead time also varies from shipment to shipment, use the combined formula:

**SS = Z × √(LT × σd² + d² × σLT²)**

Here LT is the average lead time in days, σd is the standard deviation of daily demand, d is average daily demand and σLT is the standard deviation of lead time in days. With the illustrative numbers below and a lead time that varies by 5 days (σLT = 5), safety stock rises from 111 to about 348 units: 1.65 × √(45 × 10² + 40² × 5²) = 1.65 × √44,500 ≈ 1.65 × 211.0. Lead time swings often matter more than demand swings.

## What does a worked reorder point example look like?

In this example (illustrative numbers, not Epic results), a SKU selling 40 units a day with a 45-day lead time has a reorder point of 1,911 units: 1,800 units of lead time demand plus 111 units of safety stock.

The SKU sells an average of 40 units per day, with a standard deviation of 10 units per day. Full lead time is 45 days (25 days production, 12 days freight, 8 days prep and check-in), with a steady lead time assumed. Target service level is 95%, so Z = 1.65.

| Step | Calculation | Result |
|---|---|---|
| Lead time demand | 40 × 45 | 1,800 units |
| Safety stock | 1.65 × 10 × √45 (6.71) | 111 units |
| Reorder point | 1,800 + 111 | 1,911 units |

Now compare the reorder point with **inventory position**, not just stock on hand:

**Inventory position = on hand at the marketplace + inbound in transit + open purchase orders − backorders**

If the illustrative SKU has 1,500 units on hand, 600 inbound and no backorders, its inventory position is 2,100. That is 189 units above the reorder point, or about 5 days of sales (189 ÷ 40), so the next order goes out within the week.

To run this for a whole catalog, put it in a spreadsheet such as the [Inventory Reorder Model Template](/knowledge-base/inventory-reorder-model-template).

## How much should you order when you hit the reorder point?

Order enough to reach an order-up-to level that covers the lead time plus the time until your next order review, minus what you already have in your inventory position.

**Order-up-to level = daily demand × (lead time + review period) + safety stock**

**Order quantity = order-up-to level − inventory position**

With a 30-day review period in the illustrative example, the order-up-to level is 40 × (45 + 30) + 111 = 3,111 units. When the inventory position falls to the reorder point (1,911), the order is 3,111 − 1,911 = 1,200 units. Round to case packs and supplier minimums, and check against your FBA capacity limits before placing it.

This example keeps the 111-unit safety stock for simplicity; covering the 30-day review period too would raise it to 1.65 × 10 × √75 ≈ 143.

## How do FBA capacity limits change your reorder point?

Amazon sets FBA capacity limits that can cap how many units you can send or store, so the order you calculate may be more than you can ship at once. Check your current limits in Seller Central before each order.

If the limit is tight, split the order into smaller, more frequent shipments. That shortens the review period and lowers the order-up-to level, but the reorder point itself still has to cover the full lead time, or you risk a stockout while the next shipment is in transit.

## What breaks reorder point logic?

Most reorder point errors come from bad inputs: demand measured while out of stock, planned events left out, or numbers set once and never updated.

- **Demand measured during a stockout.** Days with zero stock show zero sales, which drags the average down. Exclude out-of-stock days.
- **Ignoring planned events.** A Prime Day deal or a new marketplace launch needs a separate demand forecast, not the trailing average.
- **One reorder point for all regions.** Each country or fulfillment network has its own demand and lead time.
- **Capacity limits.** FBA capacity limits can cap how much you can send, so the order may need to be split across shipments.
- **Setting it once.** Demand and lead times move. Recalculate on a fixed cadence and track the results with the measures in the [KPI Glossary](/knowledge-base/kpi-glossary).

## How does Epic use reorder points?

Epic is a wholesale trade partner and authorized Amazon reseller that buys inventory at negotiated wholesale prices, so a stockout costs Epic sales and ranking on stock it owns.

- Epic turns reorder points into purchase orders to the brand.
- The brand's most useful input is an accurate production lead time and early notice of changes.

## Frequently asked questions

### Is the reorder point the same as the order quantity?

No. The reorder point tells you when to order. The order quantity tells you how much, usually enough to reach an order-up-to level that covers lead time plus the review period.

### Should inbound shipments count toward the reorder point?

Yes. Compare the reorder point with inventory position (on hand plus inbound plus open orders), or you will double-order.

### How much safety stock is enough?

It depends on how variable demand and lead time are and how costly a stockout is. Top sellers usually justify a higher service level than slow movers.

### How often should reorder points be recalculated?

At least monthly, and weekly for fast movers or during peak season, when both demand and fulfillment center check-in times change quickly.
