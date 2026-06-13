# Research notes — AI export ban post (Fable 5 / Mythos 5)

Working notes / source dump for the blog post `site/_posts/2000-1-1-ai-export-ban.md`.
Not published (lives outside `site/`). Last updated 2026-06-13.

## The event (verified primary sources)

- **Anthropic official statement** — https://www.anthropic.com/news/fable-mythos-access (12 Jun 2026)
- **CNBC** — https://www.cnbc.com/2026/06/12/anthropic-disables-access-to-fable-5-and-mythos-5-to-comply-with-government-directive.html (PUBLISHED FRI JUN 12 2026 9:09 PM EDT)
- **Axios (scoop)** — https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security
- **Reuters (via Investing.com)** — https://www.investing.com/news/stock-market-news/us-blocks-foreign-access-to-anthropics-most-advanced-ai-models-axios-reports-4740798
- **9to5Mac** — https://9to5mac.com/2026/06/12/anthropic-pulls-claude-mythos-5-and-claude-fable-5-following-us-government-directive/
- **Techmeme roundup** — https://www.techmeme.com/260612/p31
- **Bloomberg** — https://www.bloomberg.com/news/articles/2026-06-13/anthropic-says-us-limits-foreign-access-to-fable-5-mythos-5
- **Bloomberg Law** — https://news.bloomberglaw.com/ip-law/anthropic-says-us-limits-foreign-access-to-fable-5-mythos-5

### Model launch (3 days earlier, 9 Jun 2026)
- Anthropic — https://www.anthropic.com/news/claude-fable-5-mythos-5
- TechCrunch — https://techcrunch.com/2026/06/09/anthropics-claude-fable-5-is-a-version-of-mythos-the-public-can-access-today/
- 9to5Google — https://9to5google.com/2026/06/09/anthropic-claude-mythos-fable-5-model-release/
- CNBC — https://www.cnbc.com/2026/06/09/anthropic-mythos-claude-fable-5.html
- Claude API docs — https://platform.claude.com/docs/en/about-claude/models/introducing-claude-fable-5-and-claude-mythos-5

### Key facts
- Directive received 5:21pm ET, Fri 12 Jun 2026.
- Suspends all access "by any foreign national, whether inside or outside the United States, including foreign national Anthropic employees."
- Net effect: Anthropic disabled Fable 5 + Mythos 5 for ALL customers. Other models unaffected.
- Axios: letter from Commerce Secretary Howard Lutnick to CEO Dario Amodei; export controls to any location outside US + all foreign persons within the country; licence now required for "export, re-export or domestic transfer".
- Trigger (Axios): another company claimed it jailbroke Mythos; admin tried to get Anthropic to pause launch, failed; export-control letter followed.
- Fable 5 = public safeguarded model; Mythos 5 = same model, some protections removed for vetted cyber users (Project Glasswing). Pricing $10/M input, $50/M output tokens.
- Prior friction: DoD declared Anthropic a "supply chain risk" (label historically reserved for foreign adversaries); Anthropic sued the Trump administration; litigation ongoing (CNBC).

### Verbatim quotes (Anthropic statement)
- "we must abruptly disable Fable 5 and Mythos 5 for all our customers to ensure compliance. Access to all other Anthropic models will not be affected."
- "The letter did not provide specific details of its national security concern. Our understanding is that the government believes it has become aware of a method of bypassing, or 'jailbreaking' Fable 5."
- "To date, the government has only given us verbal evidence of a potential narrow, non-universal jailbreak, which essentially consists of asking the model to read a specific codebase and fix any software flaws."
- "validated that the level of capability displayed there is widely available from other models (including OpenAI's GPT-5.5), and is used every day by the defenders who keep systems safe."
- "we disagree that the finding of a narrow potential jailbreak should be cause for recalling a commercial model deployed to hundreds of millions of people. If this standard was applied across the industry, we believe it would essentially halt all new model deployments for all frontier model providers."
- "we believe the government should have the ability to block unsafe deployments, as part of a statutory process that is transparent, fair, clear, and grounded in technical facts. This action does not adhere to those principles."
- "We apologize for this disruption to our customers. We believe this is a misunderstanding and are working to restore access as soon as possible."

## Regime / precedent (authoritative)
- BIS deemed exports — https://www.bis.doc.gov/index.php/policy-guidance/deemed-exports
- EFF, Bernstein v. United States (code-as-speech) — https://www.eff.org/cases/bernstein-v-us-dept-justice

## Google Trends (RSS, trends.google.com/trending/rss?geo=US, 12 Jun 2026)
- "anthropic" trending, 1,000+ traffic, articles tied to the Fable 5 / Mythos 5 disablement.

## TODO
- Fold in workflow-verified citations for: chip export controls (Oct 2022 BIS rule, H20 saga), AI Diffusion Rule (Jan 2025) + rescission, DeepSeek/foreign substitution, Jensen Huang "export controls failure" quote.
