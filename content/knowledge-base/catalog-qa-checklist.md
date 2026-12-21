---
title: "How Do You Audit an Amazon Catalog? (Checklist)"
seoTitle: "Amazon Catalog Audit Checklist: Find What Costs Sales"
summary: "A catalog-level audit checklist for finding suppressed listings, broken variations, bad data and price conflicts that cost sales."
seoDescription: "An Amazon catalog audit checklist: find suppressed listings, broken variations, bad attributes, weak images and offer problems, then fix them in severity order."
category: "Templates and Downloads"
pillar: "Sell"
type: "Checklist"
difficulty: "Operator"
updated: 2026-12-21
tags: ["amazon catalog audit", "catalog", "qa", "checklist"]
related: ["catalog-hygiene-what-it-is-why-it-matters", "listing-qa-checklist", "variation-strategy-basics", "catalog-integrity-controls"]
featured: false
order: 21
status: review
---

An Amazon catalog audit checklist reviews a brand's whole marketplace catalog at once, looking for problems that only show up across many listings: suppressed or duplicate listings, broken [variation families](/knowledge-base/variation-strategy-basics), inconsistent attributes, missing content and price conflicts.

Use it when you take over a catalog, before a major sales event, after a large catalog upload, and on a regular schedule, because catalogs drift as marketplaces, sellers and automated systems change listing data. Keeping the catalog clean between audits is [catalog hygiene](/knowledge-base/catalog-hygiene-what-it-is-why-it-matters).

## How is a catalog audit different from a listing check?

A listing check goes deep on one listing; a catalog audit looks across every listing at once. The [listing QA checklist](/knowledge-base/listing-qa-checklist) checks one listing in depth before it goes live: title, bullets, images, keywords. This checklist asks whether the full set of listings is complete, consistent and under the brand's control. Run the listing QA checklist on any individual listing this audit flags.

## How do you run an Amazon catalog audit?

Export the catalog, build one master sheet, work through the checklist section by section, and fix problems in severity order. Then re-export to confirm the fixes held.

1. **Export the catalog.** Pull a full listings report from each marketplace. On Amazon, use the All Listings report and the suppressed and inactive listings views in Seller Central.
2. **Build one master sheet.** One row per SKU and marketplace, with ASIN or item ID, parent, status, price, inventory and key attributes.
3. **Work section by section** through the checklist below, logging each issue with its SKU, severity and owner.
4. **Fix in severity order.** Anything stopping a product from being bought comes first; content improvements come last.
5. **Re-export and confirm.** Marketplaces can take time to reflect changes, and some edits get overwritten by other contributors. Check again after fixes are submitted.

## How should you rank what you find?

Rank each issue by what it costs: blocking issues stop sales, revenue leaks shrink them, and quality issues weaken them over time. Fix in that order.

| Severity | Meaning | Examples |
|---|---|---|
| 1. Blocking | Product cannot be bought or found | Suppressed listing, stranded inventory, wrong category gating |
| 2. Revenue leak | Product sells less than it should | Missing Buy Box, split reviews from broken variations, duplicate listings, wrong browse node, out of stock |
| 3. Quality | Weak or inconsistent content | Missing A+ content, low image count, incomplete attributes |

## What should an Amazon catalog audit check?

Check six areas: listing status, catalog structure, attributes, images and content, pricing and offers, and customer signals. The sections below list what to look for in each.

### 1. Listing status and availability

- Every active SKU is live and buyable on every intended marketplace.
- No suppressed or search-suppressed listings (check the suppressed listings view and the reason given for each).
- No stranded inventory (units in the fulfillment network without an active offer).
- Every in-stock listing holds the Featured Offer / Buy Box, or the reason it does not is known.
- Discontinued SKUs are closed out intentionally, not left as dead listings.

### 2. Catalog structure

- No duplicate ASINs or item pages for the same product. Duplicates split reviews and sales history and can break marketplace policy.
- Every variation family has one parent, correct variation themes (size, color, count) and no unrelated products merged in.
- No orphaned child SKUs that should be in a family.
- Each product sits in the most specific correct browse node / category.
- Bundles and multipacks have their own GTINs or exemptions and correct unit counts.

### 3. Attributes and data

- Brand name is spelled identically on every listing.
- Required and recommended attributes are filled for each category (size, material, color, count, item weight and dimensions).
- Item dimensions and weights match the real product, since they drive fulfillment fees.
- GTINs are valid and match the product on the page.
- Compliance fields are complete: safety warnings, hazmat information, country of origin, and any certifications the category needs.
- Contributed data has not been overwritten. Compare live listing data with the brand's master data.

### 4. Images and content

- Main images follow the marketplace spec (for Amazon, pure white background, product filling most of the frame, at least 1,000 pixels on the longest side for zoom).
- Every listing has a full image set: lifestyle, scale, detail and infographic images.
- Titles follow one consistent pattern across the catalog and stay within the marketplace's length and character rules.
- Bullets and descriptions are accurate, with no claims the brand cannot support (especially health, safety or "best" claims).
- Backend search terms are filled, within the byte limit, and do not repeat brand names or words already in the title.
- A+ / enhanced content is published on every top-selling parent.
- Video is present on hero products where the marketplace supports it.

### 5. Pricing and offers

- Where the brand has a MAP policy, the brand's own offers are priced at or above MAP. Amazon doesn't enforce MAP, so offers from other sellers below MAP are logged and flagged to the brand, whose own MAP or reseller policy handles any follow-up.
- No unintended price conflicts between marketplaces (the same item far cheaper on one channel can trigger pricing alerts or Buy Box loss on another).
- Coupons, promotions and deals have end dates and are intentional.
- Unknown sellers on the brand's listings are logged for the [unauthorized seller monitoring workflow](/knowledge-base/unauthorized-seller-monitoring-workflow). Reselling genuine product is not by itself a violation; a report needs evidence of a counterfeit, intellectual property or policy issue.

### 6. Reviews and customer signals

- Listings with ratings below the brand's threshold are flagged for root-cause review.
- Return reasons and customer questions are checked for listing errors (wrong size chart, missing info).
- Any listing with a quality or safety complaint pattern is escalated.

## How do you log what you find?

Log every issue in one table, one row per problem, with a severity, an owner and two dates: when the fix was submitted and when it was verified live. Copy this layout into your master sheet.

| SKU / ASIN | Marketplace | Section | Issue | Severity (1-3) | Owner | Fix submitted | Verified live |
|---|---|---|---|---|---|---|---|
| | | | | | | | |
| | | | | | | | |

## How does Epic handle catalog audits?

Epic Global Inc. is a wholesale trade partner and authorized Amazon reseller that buys inventory at negotiated wholesale prices, so a broken listing costs Epic sales on stock it owns. Where applicable, Epic prices its own offers at or above the brand's MAP. Epic doesn't set or control other sellers' prices; it monitors them and flags offers below MAP to the brand.

Unknown sellers found in section 5 feed Epic's Brand Protection Command Center, which reports evidence-based violations through the brand's Brand Registry with the brand's authorization. What Amazon removes depends on the evidence, so removal is never guaranteed.

## Frequently asked questions

### How often should I audit my catalog?

Run a full audit when you take over a catalog, before peak season and after large uploads, plus on a regular schedule. Status and Buy Box checks (section 1) are worth doing weekly.

### Why do listing details change without my edits?

Marketplaces combine data from several contributors, including other sellers and automated systems. Brand Registry gives the brand more control over its listing content, but you still need to compare live data with your master data.

### Should I merge duplicate listings?

If they are truly the same product, yes. Work through Seller Support or the brand's catalog tools to merge or close the duplicate, rather than leaving both live.

### What is the most expensive catalog error?

Usually a suppressed or stranded listing on a top seller, because the product cannot sell at all. If the stock is held at Amazon (FBA), it also keeps incurring storage fees while it sits unsold.
