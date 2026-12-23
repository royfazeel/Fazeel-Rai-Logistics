# Box truck and dry van update: December 23, 2026

This records what changed on the two priority hire pages and their supporting pages, why, and how to check or undo it. It is a change record, not a ranking or lead forecast.

## Why these changes

Evidence gathered on December 23, 2026:

- **Result pages.** US result pages for "box truck dispatch services" and "dry van dispatch services" are led by dedicated service pages whose titles open with the exact phrase. No Rai Dispatch URL appeared in the result sets sampled for 29 box truck, dry van and general hire queries.
- **Autocomplete.** Suggestions include "26 ft box truck dispatch", "dispatcher for 26ft box truck", "how to get box truck loads non cdl", "53 dry van dispatcher" and "truck dispatch services for new authority".
- **Competing pages** answer questions these pages did not: payload and pallet arithmetic, the non CDL weight line, percentage versus flat weekly pricing, detention and lumper handling, and regional versus OTR planning.
- **Internal links.** A crawl of the live sitemap found the four December 18 guides with three inbound internal links each, and two older guides with two.

The homepage keeps general "truck dispatch services" intent. Box truck and dry van hire intent stays on the two equipment pages. No page was added.

## Change record for the priority pages

| Page | Field | Before | After |
|---|---|---|---|
| `/equipment/box-truck` | Title | Box Truck & Straight Truck Dispatch: 6% Fee \| Rai Dispatch | Box Truck Dispatch Services: 26 ft & Straight Trucks \| 6% |
| | Description | Box truck dispatch for 26-foot and other straight trucks in the lower 48. We check payload, dock and liftgate needs. 6% of gross on loads we book. Free setup. | Box truck dispatch for 26 ft, non CDL and straight trucks in the lower 48. We check payload, dock and liftgate fit. 6% of gross on loads we book. Free setup. |
| | H1 | Box truck and straight truck dispatch services: 6% fee | Unchanged |
| | First answer | The approved fee statement | Unchanged |
| | Primary action | Discuss your equipment | Request a free dispatch review (same link, equipment still preselected) |
| | New sections | | Load fit: nine checks; non CDL and the 26,000 pound rating; detention, layover and cancelled loads; a flat weekly fee comparison inside the cost section |
| | New questions | 13 | 15: pallets in a 26 foot box truck; percentage or flat weekly fee |
| `/equipment/dry-van` | Title, description, H1, first answer | | Unchanged |
| | Primary action | Discuss your equipment | Request a free dispatch review (same link, equipment still preselected) |
| | New sections | | 53 foot load fit: pallet positions and weight; regional or OTR: what changes; how dry van dispatch works and what it costs; detention and lumper fees |
| | New questions | 10 | 13: pallets in a 53 foot dry van; detention and lumper help; percentage or flat weekly fee |
| `/pricing` | Description | Box truck dispatch: 6% of gross revenue on loads we book. Equipment rates 3 to 11%. No setup, fixed weekly/monthly or other Rai Dispatch fees. | Box truck dispatch 6% and dry van 4% of gross revenue on loads we book. Equipment rates 3 to 11%. No setup, fixed weekly/monthly or other Rai Dispatch fees. |
| `/resources/truck-dispatch-fees` | Description | Named box trucks, cargo vans and Sprinter vans | Also names dry vans 4% |
| | New section | | Percentage fee or flat weekly fee: find the break even, with a table |
| `/services/dedicated-dispatcher` | Body | Named box trucks only | Also covers 53 foot dry vans, with a dry van question and links to both equipment pages |
| Footer, every page | Address | Address only | Address plus "Mailing address only. Dispatch support is provided remotely." |

Left unchanged on purpose: the homepage (pull request 16 is revising its title), every other equipment page, every URL, the fee schedule, the forms, the lead API, analytics and the Google Ads tag.

## Internal links added

- Box truck page: fee guide, load search worksheet, box truck startup guide and new authority page, each inside the section that raises the topic.
- Dry van page: regional and OTR services, new authority page, fee guide, dry van rate guide, dispatcher choice guide and semi truck dispatch guide.
- "Continue exploring" routes added from the two load search guides, the fee guide, the dispatcher choice guide, the dedicated dispatcher, regional, OTR and load booking services, and the owner operator and new authority pages.
- Inbound internal links after the change: box truck rate guide 3 to 6, dry van rate guide 3 to 6, box truck startup guide 3 to 5, dry van versus reefer 3 to 4, semi truck dispatch guide 2 to 4, independent dispatcher guide 2 to 4.

## Facts and examples

- Every worked figure is labelled hypothetical or illustrative. The flat weekly amount ($300) is a comparison input set in `dispatch-pricing.ts`; it is not a Rai Dispatch price or a quote from any company.
- Regulatory statements are limited to the CDL vehicle groups (49 CFR 383.5 and 383.91) and Interstate weight limits (23 CFR 658.17). The source links are in `equipment-search-content.ts`.
- Detention wording repeats the published FAQ answer: Rai Dispatch helps document times and request eligible pay under the agreed load terms. Nothing promises a payment, a load, a rate or a result.
- No review, testimonial, customer name or market rate was added.

## Decisions for the owner

1. **Billing base.** The pages still ask carriers to confirm how fuel surcharge and accessorials are treated. A plain sentence saying whether detention, layover, TONU and reimbursements count toward the percentage would answer a question competing pages answer directly.
2. **Carrier proof.** No testimonial or case result is published. Only real, permissioned carrier feedback should be added.
3. **Short callback form** on the two equipment pages (truck, name, phone). Not built here because it changes lead capture.

## Checks run on the built branch

`npm run typecheck`, `npm run build`, `verify-seo` (79 of 79 pages), `verify-indexing`, `verify-search-access`, `verify-equipment-contact`, `verify-fee-calculator`, `verify-load-economics`, `verify-analytics` and `verify-lead-api` (local harness only) all passed. Both pages were also checked at 375 pixels wide: no horizontal overflow, tables fit, call, text and WhatsApp bar present.

## After publishing

- Sitemap dates for the four changed routes are set to December 23, 2026 and the fee guide carries the same revision date. If the change is published later, set them to the publishing day so the dates stay true and the IndexNow workflow picks the URLs up.
- IndexNow reaches Bing and other participating engines, not Google. Request indexing for the two equipment pages in Google Search Console.
- Compare equal periods before and after for the two equipment pages: United States, Web, clicks, impressions, CTR and position by query, at 7, 28, 60 and 90 days. The box truck title and the button wording are tests; revert them if the comparison is worse.

## Rollback

Revert the merge commit. No URL, redirect, data file or environment setting changes, so a revert restores the previous pages exactly.
