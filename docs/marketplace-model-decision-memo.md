# Marketplace model comparison for Umoja

Status: recommendations for review, 2026-12-02. No product-model decision or implementation authorization.

Umoja should retain its curated individual and team engagement paths. The useful lesson from other platforms is how clearly they explain the client's next step and the evidence behind a match. Their transaction systems, public discovery mechanisms, and commercial promises do not establish what Umoja can responsibly offer.

The governing baseline remains [the product blueprint](product-blueprint.md) and ADR 0002: human qualification, consented and moderated public profiles, private contact and HR data, scoped project access, and finance disabled pending legal approval. Individual placement, client-directed teams, and Umoja-managed delivery require distinct responsibility agreements.

## Comparison

The descriptions below concern the named public flows, not every enterprise offering. Sources are official product/help pages checked on 2026-12-02; the final column contains recommendations for Umoja.

| Platform | Published engagement flow | Useful pattern for Umoja | Boundary to preserve |
| --- | --- | --- | --- |
| Upwork | Clients post jobs, review proposals and interview, or purchase predefined projects with scope, price and timeline through Project Catalog. Contracts, communication and payments are integrated. [Hiring guide](https://support.upwork.com/hc/en-us/articles/211063398-How-to-start-hiring-on-Upwork) | Explain required brief information and distinguish engagement routes clearly. | Do not introduce public proposals, instant package purchases or payment handling. A qualified request is not a contract. |
| Fiverr | Clients search Gigs, compare packages and reviews, contact freelancers and place orders. Individual freelancers and agencies are available. [Client guide](https://help.fiverr.com/hc/en-us/articles/360010558038-How-Fiverr-works-for-clients) | Make service scope and the difference between a specialist and a team easy to understand. | Do not turn capability cards into priced Gigs, public ratings or guaranteed delivery packages. |
| Contra | Clients browse Discover, post public/private jobs, or ask its team for a shortlist; the platform also supplies contracts and payment workflows. [Client overview](https://contra.com/how-it-works/clients) | Combine clear portfolio evidence with a human-assisted next step. | Do not copy public job feeds, budget-ranked discovery or integrated contracting/payroll before their separate approvals. |
| Toptal | Domain experts hand-select matches from its screened network; its FAQ also describes a trial process. [FAQ](https://www.toptal.com/faq) | Closest reference for explaining human qualification and reviewed expertise. | Do not borrow its screening percentages, matching speed or trial guarantees as Umoja claims. Matching does not itself establish delivery liability. |
| Malt | Its general marketplace uses direct client messages and freelancer quotes, rather than public job postings. Malt Strategy instead preselects opportunities through consultants. [Freelancer onboarding guide](https://help.malt.com/hc/en-150/articles/30748346951826-How-do-I-get-started-as-a-freelancer-on-Malt) | Explain approval, availability and the next engagement step; recognize that curation has multiple forms. | Absence of bidding alone is insufficient: unrestricted client messaging and quote acceptance still differ from Umoja's qualified intake. |

## Recommended decisions

1. Keep the homepage's two client routes and separate contributor/learning routes. Measure whether visitors understand the next step using bilingual usability sessions and qualified-intake outcomes, rather than inventing conversion targets.
2. Keep public talent discovery consent-led and moderated. If users demonstrate a need for filters, propose a separate decision limited to already approved public skills, language and region fields. Require clear empty states, no private availability/rates leakage, and no opaque ranking. This memo does not authorize those filters.
3. Keep staffing suggestions under accountable human review. Any future assistance should expose its evidence and allow correction; automated hiring decisions remain outside the accepted MVP.
4. Publish case studies and testimonials only with verified evidence and recorded permission. Do not substitute marketplace ratings, fictional specialists or unsupported scale claims for proof.
5. Keep contracts, escrow, commissions and payouts outside this PR. Before commercial automation, governance must approve each engagement's contracting party, responsibilities and dispute process, with qualified legal/tax review for the relevant jurisdictions. Competitor workflows are not evidence of Umoja's legal readiness.

## Conditions for revisiting the model

After approved pilots, product and operations owners should assess recurring unmet client needs, staffing effort, contributor consent, delivery acceptance and disputes. A proposal for broader discovery or transactions should identify a specific problem, an accountable owner, privacy and authorization changes, bilingual/mobile implications, operational cost, and explicit legal gates. Submit that proposal as a separate ADR; do not infer approval from the homepage design or this comparison.
