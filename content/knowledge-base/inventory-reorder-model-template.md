---
title: "Amazon Reorder Spreadsheet Template: Columns, Formulas and an Example"
seoTitle: "Amazon Reorder Spreadsheet Template: Columns and Formulas"
summary: "A one-row-per-SKU spreadsheet layout with columns and formulas for safety stock, reorder point and order quantity."
seoDescription: "An Amazon reorder spreadsheet template: one row per SKU with the columns and formulas for safety stock, reorder point and order quantity, plus a worked example."
category: "Templates and Downloads"
pillar: "Buy"
type: "Template"
difficulty: "Advanced"
updated: 2026-12-21
tags: ["amazon reorder spreadsheet", "inventory", "reorder", "template", "forecasting"]
related: ["reorder-point-logic-explained", "weekly-operating-cadence-doc", "kpi-glossary"]
featured: false
order: 24
status: review
---

This Amazon reorder spreadsheet template is a one-row-per-SKU sheet that tells you, each week, which SKUs to reorder and how many units to order. It calculates safety stock, the reorder point and the order quantity from four inputs: daily demand, demand variability, full lead time and current inventory.

This page is the spreadsheet: the columns, the formulas and a filled-in example row. For why each formula works, read [reorder point logic explained](/knowledge-base/reorder-point-logic-explained).

## What inputs does the model need?

You need sales history, full lead time, current inventory, order rules and a target service level. Gather them per SKU and per marketplace before you fill in the sheet.

- **Sales history:** units sold per day for the last 4 to 8 weeks, with out-of-stock days removed.
- **Lead time:** days from purchase order to sellable stock at the marketplace, including production, freight, prep and check-in.
- **Inventory:** units on hand at the marketplace, units in transit and units on open purchase orders.
- **Order rules:** case pack size, supplier minimum order quantity and your review period (how often you place orders).
- **Service level:** how often you want to avoid a stockout, set as a Z-score.

## What columns and formulas does a reorder template need?

The template needs 23 columns: inputs for demand, lead time, review period, service level, inventory and order rules, and formulas that turn them into safety stock, a reorder point and a final order quantity. Column letters assume the table starts in column A, with one SKU per row starting at row 2. Inputs are typed in; calculated columns use the formulas shown.

Because you only place orders every review period, safety stock has to cover the lead time plus the review period. That is why column H uses SQRT(E2+F2).

| Col | Column name | Type | Formula or source |
|---|---|---|---|
| A | SKU / ASIN | Input | From catalog |
| B | Marketplace / region | Input | One row per SKU per region |
| C | Avg daily demand (units) | Input or calc | Units sold in period ÷ in-stock days in period |
| D | Std dev of daily demand | Input or calc | =STDEV.S(daily sales range), in-stock days only |
| E | Lead time (days) | Input | Production + freight + prep + check-in |
| F | Review period (days) | Input | Days between order reviews, e.g. 7 or 14 |
| G | Z-score | Input | 1.65 for 95%, 2.05 for 98%; or =NORM.S.INV(service level) |
| H | Safety stock | Calc | =ROUNDUP(G2\*D2\*SQRT(E2+F2),0) |
| I | Reorder point | Calc | =ROUNDUP(C2\*E2,0)+H2 |
| J | On hand | Input | Sellable units at the marketplace |
| K | Inbound | Input | Units shipped, not yet received |
| L | Open POs | Input | Units ordered, not yet shipped |
| M | Inventory position | Calc | =J2+K2+L2, minus any backorders |
| N | Weeks of cover (incl. inbound and open POs) | Calc | =IFERROR(M2/(C2\*7),"") |
| O | Reorder now? | Calc | =IF(M2<=I2,"YES","no") |
| P | Order-up-to level | Calc | =ROUNDUP(C2\*(E2+F2),0)+H2 |
| Q | Raw order qty | Calc | =IF(O2="YES",MAX(P2-M2,0),0) |
| R | Case pack | Input | Units per carton |
| S | Supplier MOQ | Input | Minimum units per order |
| T | Final order qty | Calc | =IF(Q2=0,0,CEILING(MAX(Q2,S2),R2)) |
| U | Days until stockout | Calc | =IFERROR(J2/C2,"") |
| V | Stockout before arrival? | Calc | =IF(U2<E2,"RISK","ok") |
| W | Notes / overrides | Input | Promotions, launches, supplier delays |

## What does a filled-in row look like?

This example uses illustrative numbers, not Epic results: a SKU selling 25 units a day, with a 60-day lead time, a 14-day review period and a 98% service level. Each calculated value shows its arithmetic.

| Column | Value | How it was calculated |
|---|---|---|
| Avg daily demand (C) | 25 | Input |
| Std dev (D) | 8 | Input |
| Lead time (E) | 60 | Input |
| Review period (F) | 14 | Input |
| Z-score (G) | 2.05 | 98% service level |
| Safety stock (H) | 142 | 2.05 × 8 × √(60 + 14) = 2.05 × 8 × 8.60 = 141.1, rounded up |
| Reorder point (I) | 1,642 | 25 × 60 + 142 = 1,500 + 142 |
| On hand / inbound / open POs (J, K, L) | 900 / 700 / 0 | Inputs |
| Inventory position (M) | 1,600 | 900 + 700 + 0 |
| Weeks of cover, incl. inbound and open POs (N) | 9.1 | 1,600 ÷ (25 × 7) = 1,600 ÷ 175 |
| Reorder now? (O) | YES | 1,600 is at or below 1,642 |
| Order-up-to level (P) | 1,992 | 25 × (60 + 14) + 142 = 1,850 + 142 |
| Raw order qty (Q) | 392 | 1,992 − 1,600 |
| Case pack / MOQ (R, S) | 12 / 600 | Inputs |
| Final order qty (T) | 600 | The larger of 392 and the 600-unit MOQ is 600, already a multiple of the 12-unit case pack (50 cases) |
| Days until stockout (U) | 36 | 900 ÷ 25, on hand only |
| Stockout before arrival? (V) | RISK | 36 days of stock on hand vs 60-day lead time |

The RISK flag matters: check whether the 700 inbound units arrive before day 36, when on-hand stock runs out. If their expected arrival date is later, this SKU needs an expedited shipment or a temporary cut in ad spend to slow sales. The order quantity also shows how a supplier minimum can push an order above what the formula asks for; the extra units simply add cover.

## How do you use it each week?

Refresh the inputs, filter for SKUs that need an order or are at risk, review each one, and place the orders. Run it as part of your [weekly operating cadence](/knowledge-base/weekly-operating-cadence-doc) so it happens on the same day every week.

1. Refresh sales, on hand, inbound and open PO columns from marketplace reports.
2. Filter column O for "YES" and column V for "RISK".
3. Review each flagged SKU against the notes column for promotions or launches that change demand.
4. Check marketplace storage limits before approving order quantities.
5. Place purchase orders and add them to column L so they are not ordered twice.
6. Once a month, refresh lead times from actual shipment dates and recheck service levels and weeks of cover. For on-hand weeks of cover, see the [KPI glossary](/knowledge-base/kpi-glossary).

## What are the common mistakes?

Most errors come from bad inputs, not bad formulas. Watch for these four.

- Averaging demand over stockout days, which understates true demand.
- Using production time instead of full lead time.
- Leaving inbound or open POs out of inventory position, which causes double orders.
- One row for a SKU sold in several countries. Use one row per SKU per region.

## How does Epic use a reorder model?

Epic Global Inc. is a wholesale trade partner and authorized Amazon reseller that buys inventory at negotiated wholesale prices, so a model like this drives Epic's own purchase orders to the brand. Epic runs the forecast and, under its standard model, pays fulfillment and storage for the stock it owns. The brand's part is to supply reliable lead times, case packs and minimums, and to flag production changes early.

## Frequently asked questions

### Can I use this for Walmart, eBay or TikTok Shop too?

Yes. Add a row per SKU per marketplace or fulfillment network, since each has its own demand and lead time.

### What if I do not have enough sales history?

Use a launch forecast for column C and a higher buffer, such as a fixed number of extra days of demand, until 6 to 8 weeks of data exist.

### Why does safety stock use lead time plus review period?

You only check the sheet and place orders once per review period, so demand can run high for the whole lead time plus the days until your next review. Safety stock has to cover that full window.

### Why round up to case packs?

Suppliers ship in full cartons, and marketplace prep rules often require case-packed inventory to be shipped in consistent carton quantities.
