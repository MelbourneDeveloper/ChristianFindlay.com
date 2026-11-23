# Fact & Link Verification — `2000-1-1-ai-export-ban.md`

Every link in the post was opened in a real browser (Playwright), in reverse order, on
2026-06-13. For each I record: does it load (not a 404/dead), and does the page actually
support the claim/quote it is cited for. This file lives outside `site/` so it is not published.

Legend: ✅ loads + supports claim · ⚠️ loads but issue · ❌ broken/404 · ⏳ blocked (bot wall), needs manual recheck

---

## Issues found (action required)

- **❌ Line 112 — unverified direct quote.** The "quoted in full" line attributed to Judge Rita Lin — *"Nothing in the governing statute supports the Orwellian notion that an American company may be branded a potential adversary and saboteur of the U.S. for expressing disagreement with the government."* — is **NOT present** on the cited Breaking Defense page (the words "Orwellian", "saboteur", "notion" do not appear). No source on the page supports it. FIX: find a primary source (the ruling / a report carrying the quote) or remove the quotation.
- **⚠️ Line 116 — embellishment beyond source.** Article says the red lines were "autonomous **lethal** weapons, and **mass** surveillance **of Americans**." The cited Breaking Defense page only says "safeguards limiting the use of its AI systems for **surveillance and autonomous weapons**." Drop "lethal", "mass", and "of Americans" (or cite a source that says them).
- **⚠️ Line 66 — citation mismatch.** "So in [October 2023 BIS rewrote the rule](…/2025-00636/framework-for-artificial-intelligence-diffusion) to close that gap." The linked Federal Register document is the **January 2025 AI Diffusion Rule**, not the **October 2023** chip-control update. The link does not support the sentence. FIX: repoint to the Oct 2023 BIS interim final rule ("Implementation of Additional Export Controls", FR 2023-23055, published 2023-10-25) or reword.

---

## Verified links (in reverse order of appearance)

| # | Source / location | URL | Loads | Claim check |
|---|---|---|---|---|
| 1 | Anthropic statement (wrap-up, multiple) | anthropic.com/news/fable-mythos-access | ⏳ | "Rate exceeded" throttle on automated access — recheck manually |
| 2 | 15 CFR §734.13 deemed export (L56, L124) | law.cornell.edu/cfr/text/15/734.13 | ✅ | Both quoted phrases present verbatim: "...to a foreign person in the United States" + "most recent country of citizenship or permanent residency" |
| 3 | AI Diffusion Rule (L58, L126) | federalregister.gov/…/2025-00636/framework-for-artificial-intelligence-diffusion | ✅ | Title "Framework for Artificial Intelligence Diffusion", Jan 2025 — correct here |
| 3b | "October 2023 BIS rewrote the rule" (L66) | (same URL as #3) | ⚠️ | MISMATCH — see Issues above |
| 4 | Lawfare (L114) | lawfaremedia.org/article/pentagon's-anthropic-designation-won't-survive-first-contact-with-legal-system | ✅ | Both quotes present: "without notice or an opportunity to be heard" + "partial nationalization" |
| 5 | CRS product (L114) | congress.gov/crs-product/IF13217 | ✅ | Title "Federal Government and Anthropic: Considerations for AI Innovation and Competition" |
| 6 | ECRA / Authority of the President (L58) | law.cornell.edu/uscode/text/50/4812 | ✅ | Title "50 U.S. Code § 4812 - Authority of the President" |
| 7 | Emerging & foundational tech (L58) | law.cornell.edu/uscode/text/50/4817 | ✅ | Title matches: "…export of emerging and foundational technologies" |
| 8 | IEEPA (L58) | law.cornell.edu/uscode/text/50/1702 | ✅ | All quoted words present: investigate/block/regulate/prevent or prohibit/exportation/transfer |
| 9 | BIS (L56) | commerce.gov/bureaus-and-offices/bis | ✅ | "Bureau of Industry and Security \| U.S. Department of Commerce" (Cloudflare clears) |
| 10 | BIS deemed export (L56) | bis.gov/learn-support/deemed-exports/what-deemed-export | ✅ | Loads, on-topic (deemed exports) |
| 11 | BIS rescission (L58) | bis.gov/press-release/department-commerce-announces-rescission-biden-era-artificial-intelligence-diffusion-rule-strengthens | ✅ | Loads, mentions rescission + diffusion rule |

(continuing — remaining links below as checked)
