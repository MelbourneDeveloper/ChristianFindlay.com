---
layout: post
title: "AI Slopgeddon: The Greatest Quality Tool Ever Built, Used For Everything Except Quality"
description: "AI coding tools are the most powerful software-quality instrument ever built — and the industry is using them to ship more slop, faster. The data on bugs, security, churn, and layoffs, and why quality-first engineers will inherit the earth."
date: "2026/06/21 00:00:00 +0000"
author: "Christian Findlay"
post_image: "/assets/images/blog/ai-slopgeddon/header.webp"
image: "/assets/images/blog/ai-slopgeddon/header.webp"
tags: ai
categories: [software development]
permalink: /blog/:title
---

Imagine you've just been handed the most powerful quality assurance tool in the history of software engineering. It can refactor legacy code, write comprehensive test suites, enforce static analysis rules, find security vulnerabilities, and reduce technical debt at a speed no human team could match. It works 24 hours a day. It doesn't complain about doing the boring stuff. It's essentially a tireless, hyper-competent intern whose entire purpose in life is to make your codebase cleaner.

What do you do with this miracle?

**If you're the software industry in 2025–2026, you use it to ship more half-baked features faster, fire the people who know where the bodies are buried, and declare victory on a quarterly earnings call.**

Welcome to the Slopgeddon.

## The Numbers Don't Lie (But the Dashboards Do)

Let's be clear about what AI coding tools actually deliver. They are *genuinely* fast. A [Carnegie Mellon study](https://arxiv.org/abs/2511.04427#:~:text=Short%2DTerm%20Velocity) tracking 806 GitHub repositories found that Cursor adoption produced a roughly 281% spike in lines of code in the first month and a ~55% jump in commits. GitHub's own [Copilot experiment](https://arxiv.org/abs/2302.06590#:~:text=completed%20the%20task%2055.8%25%20faster) had developers completing a task 55.8% faster. [McKinsey clocked](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/unleashing-developer-productivity-with-generative-ai#:~:text=writing%20new%20code%20in%20nearly%20half%20the%20time) developers writing new code in nearly half the time and refactoring in nearly two-thirds the time. The [GitHub Octoverse 2025 report](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/#:~:text=43.2%20million%20pull%20requests) recorded 43.2 million monthly pull-request merges — up 23% year-over-year. GitHub's own telemetry has put [Copilot's share of the code its users write](https://github.blog/news-insights/product-news/github-copilot-for-business-is-now-available/#:~:text=46%25%20of%20code%20being%20built%20using%20GitHub%20Copilot) as high as 46% on average, and 61% in Java.

These are real numbers. The speed is not an illusion.

What *is* an illusion is the assumption that more code, shipped faster, equals better software. That same [Carnegie Mellon study](https://arxiv.org/abs/2511.04427#:~:text=persistent%20increase%20in%20static%20analysis%20warnings) found static analysis warnings rose ~30%, code complexity increased ~41%, and — here's the kicker — the velocity boost evaporated after about two months, while the quality degradation persisted. They shipped a bunch of slop, the slop made the codebase harder to work with, and the initial speed high wore off like a sugar crash.

[Uplevel Data Labs studied](https://uplevelteam.com/blog/ai-for-developer-productivity#:~:text=41%25%20more%20bugs) nearly 800 developers and found those with Copilot access introduced **41% more bugs**, with no meaningful gain in PR throughput. [CodeRabbit's analysis](https://www.coderabbit.ai/blog/state-of-ai-vs-human-code-generation-report#:~:text=470%20open%2Dsource%20GitHub%20pull%20requests) of 470 open-source pull requests found AI-authored PRs carried 1.7× more issues, 75% more logic and correctness errors, and roughly 8× more excessive I/O operations. [Cortex's 2026 benchmark](https://www.cortex.io/post/ai-is-making-engineering-faster-but-not-better-state-of-ai-benchmark-2026#:~:text=Incidents%20per%20pull%20request%20increased%20by%2023.5%25) found that while PRs per author rose 20%, incidents per pull request climbed 23.5% and change-failure rates rose about 30%.

Google's [DORA team](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report#:~:text=reduction%20in%20delivery%20stability%20by%207.2%25) — whose annual report is the closest thing this industry has to peer-reviewed scripture — estimated in 2024 that as AI adoption rose, delivery stability fell by an estimated 7.2%. Their [2025 follow-up](https://redmonk.com/rstephens/2025/12/18/dora2025/#:~:text=AI%20adoption%20not%20only%20fails%20to%20fix%20instability) didn't mince words: "AI adoption not only fails to fix instability, it is currently associated with increasing instability."

So to summarise: we're writing more code, at higher speed, with more bugs, less stability, and mounting complexity. The dashboards show green because they measure velocity. The customers see red because they experience quality.

## The Tool That Could Save Us (If We'd Let It)

Here's the thing that makes the Slopgeddon so darkly comic: *the same tool that's being used to create the mess could fix it*. This is what nobody in leadership seems to grok.

AI doesn't care whether you ask it to write a new feature or write a test for an existing one. It will happily generate a comprehensive test suite, enforce linting rules across a million-line codebase, identify dead code paths, refactor duplicated logic, and flag security vulnerabilities. These are the exact tasks that human developers have been procrastinating on since the invention of the TODO comment. The AI doesn't procrastinate. It doesn't get bored. It doesn't need to be convinced that writing tests is a noble calling.

And yet — [GitClear's analysis](https://www.gitclear.com/ai_assistant_code_quality_2025_research#:~:text=25%25%20of%20changed%20lines%20in%202021%2C%20to%20less%20than%2010%25) of 211 million changed lines, drawn from repositories owned by Google, Microsoft, Meta and a raft of enterprise C-corps, found that refactored code **collapsed** from 25% of all changed lines in 2021 to below 10% in 2024. Copy-pasted code rose from 8.3% to 12.3%. Code clones quadrupled, and for the first time in GitClear's dataset history, "copy/paste" overtook "moved" code — developers are now duplicating more code than they refactor. Short-term churn is climbing too.

Code clones up fourfold. Refactoring down by more than half. Copy-paste outpacing reuse for the first time ever. These are not the metrics of an industry using AI to improve quality. These are the metrics of an industry that gave a flamethrower to someone who was supposed to clear brush — and instead set the house on fire.

## The Agent Babysitter Economy

Meanwhile, the developers who haven't been laid off are discovering a new job description they didn't sign up for: **agent babysitter**.

The [Stack Overflow 2025 Developer Survey](https://survey.stackoverflow.co/2025/ai/#:~:text=84%25%20of%20respondents%20are%20using) tells the story in numbers. 84% of developers use or plan to use AI tools. But trust has cratered: in 2024, [43% felt good about AI accuracy](https://survey.stackoverflow.co/2024/ai#:~:text=43%25%20feel%20good%20about%20AI%20accuracy); by 2025, [just 33% do — and 46% now actively *distrust* the output](https://survey.stackoverflow.co/2025/ai/#:~:text=actively%20distrust%20the%20accuracy). The top frustration? 66% say AI gives ["solutions that are almost right, but not quite"](https://survey.stackoverflow.co/2025/ai/#:~:text=almost%20right%2C%20but%20not%20quite). And [debugging AI-generated code](https://survey.stackoverflow.co/2025/ai/#:~:text=Debugging%20AI%2Dgenerated%20code%20is%20more%20time%2Dconsuming) is now the second-biggest gripe, with 45% saying it eats more time than it saves.

[Sonar's 2026 developer survey](https://www.sonarsource.com/company/press-releases/sonar-data-reveals-critical-verification-gap-in-ai-coding/#:~:text=96%25%20of%20developers%20report%20they%20do%20not%20fully%20trust) is even more damning: 96% don't fully trust AI-generated code's functional accuracy, yet only 48% always check it before committing. 38% say reviewing AI code takes *more* effort than reviewing a human's. The top complaint — 53% — is code that ["looks correct but isn't reliable"](https://www.sonarsource.com/company/press-releases/sonar-data-reveals-critical-verification-gap-in-ai-coding/#:~:text=looks%20correct%20but%20isn%27t%20reliable).

Let that sink in. More than half of the AI code that gets reviewed **looks right but isn't**. This is worse than obviously wrong code. Obviously wrong code gets caught. Subtly wrong code ships.

The [METR randomised controlled trial](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/#:~:text=take%2019%25%20longer%20to%20complete%20issues) may be the most revealing data point of all. Sixteen experienced open-source developers working on 246 real tasks, in codebases they knew intimately, were **19% slower** with AI tools — despite predicting they'd be 24% faster, and despite estimating afterwards that they'd been 20% faster. The gap between perceived and actual performance was 43 percentage points. If the people using AI can't tell whether it's helping them, what chance does management have?

## Fire the Humans, Hire Them Back Later

While all this is happening, companies are enthusiastically cutting engineering headcount. [CNBC reported](https://www.cnbc.com/2025/12/21/ai-job-cuts-amazon-microsoft-and-more-cite-ai-for-2025-layoffs.html#:~:text=almost%2055%2C000%20layoffs) nearly 55,000 AI-attributed layoffs in 2025 alone. [IEEE Spectrum, citing Bureau of Labor Statistics data](https://spectrum.ieee.org/ai-effect-entry-level-jobs#:~:text=fell%20a%20dramatic%2027.5%20percent), notes U.S. programmer employment fell 27.5% between 2023 and 2025; entry-level hiring at the 15 biggest tech firms dropped 25%.

The poster children are instructive. [Salesforce declared](https://www.salesforceben.com/salesforce-will-hire-no-more-software-engineers-in-2025-says-marc-benioff/#:~:text=not%20adding%20any%20more%20software%20engineers) it would hire no new software engineers in 2025 after a 30%-plus productivity boost from AI. [Klarna cut](https://www.fastcompany.com/91468582/klarna-tried-to-replace-its-workforce-with-ai#:~:text=from%205%2C500%20to%203%2C400) its workforce from 5,500 to 3,400 and handed customer service to an AI chatbot it said did the work of 700 agents — then watched quality collapse and started pulling humans back in. [Shopify's CEO](https://www.cnbc.com/2025/04/07/shopify-ceo-prove-ai-cant-do-jobs-before-asking-for-more-headcount.html#:~:text=cannot%20get%20what%20they%20want%20done%20using%20AI) told staff they must prove they "cannot get what they want done using AI" before asking for more headcount. A [Harvard Business Review analysis](https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance) argues companies are shedding workers based on AI's *potential*, not its proven performance — and [Forrester predicts](https://hrexecutive.com/the-ai-layoff-trap-why-half-will-be-quietly-rehired/#:~:text=55%25%20of%20employers%20report%20regretting) 55% of employers already regret their AI-driven layoffs.

This is the part where the tragedy becomes a farce. The experienced developers being laid off are precisely the people who understand architectural decisions, enforce code standards, mentor juniors, and catch the kind of subtly-wrong-but-looks-right code that AI loves to produce. They are the quality backstop. And they're being removed from the system at the exact moment the system needs them most.

## Security: The Silent Catastrophe

If the quality story is bad, the security story is a horror film. [NYU researchers found](https://arxiv.org/abs/2108.09293#:~:text=approximately%2040%25%20to%20be%20vulnerable) about 40% of Copilot-generated code was vulnerable to common exploits. [Stanford found](https://arxiv.org/abs/2211.03622#:~:text=more%20likely%20to%20believe%20they%20wrote%20secure%20code) that developers using AI assistants wrote less secure code while being *more* confident it was secure — the worst possible combination.

[Veracode's 2025 report](https://www.veracode.com/blog/genai-code-security-report/#:~:text=45%25%20of%20code%20samples%20failed) tested more than 100 LLMs across 80 coding tasks and found 45% introduced OWASP Top 10 vulnerabilities. Java hit a 72% failure rate. Models failed at cross-site-scripting prevention 86% of the time and [log injection 88% of the time](https://www.helpnetsecurity.com/2025/08/07/create-ai-code-security-risks/#:~:text=88%20percent%20were%20vulnerable%20to%20log%20injection). The most sobering finding: security performance stayed flat regardless of model size or release date. Bigger, newer models are not more secure.

[Checkmarx's 2025 survey](https://www.infosecurity-magazine.com/news/majority-of-orgs-ship-vulnerable/#:~:text=81%25%20of%20organizations%20knowingly%20ship%20vulnerable%20code) of around 1,500 CISOs, AppSec managers and developers found 81% of organisations knowingly ship vulnerable code, and 98% suffered a breach from vulnerable code in the past year — up from 91% the year before. The vibes-based security model is scaling beautifully.

[Harness found](https://www.harness.io/the-state-of-ai-in-software-engineering#:~:text=72%25%20of%20organizations%20have%20already) 72% of organisations have already had at least one production incident caused directly by AI-generated code, and 73% warned that, left unmanaged, AI assistants "could significantly widen the blast radius" of a bad release.

## The Corollary: Quality Engineers Will Inherit the Earth

Here's where the article pivots from diagnosis to prognosis, and where I want to be direct with every developer reading this who cares about craftsmanship.

**You are about to become the most valuable person in the building.**

The current trajectory is unsustainable. Technical debt is compounding. Defects are rising. Security vulnerabilities are accumulating. Experienced engineers are being shed. And the AI tools being used to create this mess are not going to stop — they're going to get faster, and the people directing them are going to continue optimising for throughput because that's what the dashboards measure and that's what the quarterly earnings require.

But debt comes due. Every duplicated code block is a future merge conflict. Every skipped test is a future production incident. Every ignored static analysis warning is a future security breach. The interest rate on technical debt is not linear — it's exponential, because each shortcut makes the next shortcut more likely and harder to unwind.

Within one to two years, companies that went all-in on the velocity-at-all-costs approach will hit a wall. The codebase will be so riddled with AI-generated slop that feature development slows to a crawl despite all the tooling. Incidents will spike. Customer trust will erode. And someone in a meeting will finally say the quiet part out loud: *"We need to stop and fix what we've got."*

When that moment arrives, they won't need more AI agents. They'll need **engineers who know what good looks like**. People who understand why refactoring matters, why test coverage isn't a vanity metric, why static analysis exists, why code review is a skill, why architecture decisions have decades-long consequences. The kind of developer who, when handed a powerful AI tool, uses it to *delete* code and write tests rather than pile on more features.

[Addy Osmani at Google](https://addyo.substack.com/p/the-70-problem-hard-truths-about#:~:text=final%2030%25%20becomes%20an%20exercise%20in%20diminishing%20returns) calls this "The 70% Problem": AI gets you 70% of the way there surprisingly quickly, but that final 30% — edge cases, security, production readiness — is as hard as ever. [Kent Beck](https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes#:~:text=In%20augmented%20coding%20you%20care%20about%20the%20code) draws the line between "vibe coding," where "you don't care about the code, just the behavior of the system," and "augmented coding," where "you care about the code, its complexity, the tests, & their coverage." [DHH](https://lexfridman.com/dhh-david-heinemeier-hansson-transcript#:~:text=competence%20draining%20out%20of%20my%20fingers) keeps AI out of his editor because, as he put it, he can "literally feel competence draining out of my fingers." [ThoughtWorks](https://www.thoughtworks.com/en-us/radar/techniques/complacency-with-ai-generated-code#:~:text=Complacency%20with%20AI%2Dgenerated%20code) has parked "Complacency with AI-generated code" on Hold in its Technology Radar — across successive editions.

The backlash is already forming. And when it arrives in full, the developers with a quality-first mindset — the ones who resisted the pressure to just ship more slop — will be the ones companies desperately need and can't easily replace.

## What Companies Should Do Right Now

The fix is not to stop using AI. That would be idiotic. AI is, and I cannot stress this enough, an *extraordinary* tool for improving software quality. The fix is to point it in the right direction.

Use AI agents to generate test suites. Use them to enforce static analysis. Use them to refactor duplicated code. Use them to run security scans. Use them to write documentation. Use them to reduce tech debt. These are the tasks where AI's speed-without-understanding trade-off is an acceptable trade-off, because the output is verifiable by existing automated systems. A test either passes or it doesn't. A linting rule either holds or it doesn't. A security scan either finds the vulnerability or it doesn't.

The place where AI's weaknesses become catastrophic is in **unsupervised feature generation** — where the output "looks correct but isn't reliable," where the blast radius is production, and where the only verification method is a tired human reviewing a [154%-larger pull request](https://www.faros.ai/blog/ai-software-engineering#:~:text=154%25%20increase%20in%20average%20PR%20size) at the end of a long sprint.

Stop measuring lines of code. Stop measuring PRs merged. Start measuring defect escape rate, mean time to recovery, change failure rate, and customer-reported issues. These are the DORA metrics that actually correlate with delivery performance, and they are the exact metrics that AI-first feature-pumping is degrading.

And for the love of all that is maintainable: **stop laying off your senior engineers**. They are the immune system. You are removing the immune system in the middle of a pandemic of slop.

## The Punchline

We have the most powerful software quality tool ever invented, and we're using it like a toddler uses a fire hose. The water's there. The pressure's there. But nobody's aiming it at the fire.

If you're a developer who cares about quality, hold your nerve. The Slopgeddon won't last. The debt will come due. And when it does, the industry won't need more AI agents. It'll need you.

## Sources

Every claim and quote above links inline to its source — each inline link jumps straight to the quoted line on the source page. The full list, for reference:

- Carnegie Mellon — He et al., [Speed at the Cost of Quality: How Cursor AI Increases Short-Term Velocity and Long-Term Complexity in Open-Source Projects](https://arxiv.org/abs/2511.04427) (arXiv:2511.04427)
- GitHub Copilot RCT — Peng et al., [The Impact of AI on Developer Productivity: Evidence from GitHub Copilot](https://arxiv.org/abs/2302.06590) (arXiv:2302.06590)
- McKinsey — [Unleashing developer productivity with generative AI](https://www.mckinsey.com/capabilities/tech-and-ai/our-insights/unleashing-developer-productivity-with-generative-ai)
- GitHub — [Octoverse 2025](https://github.blog/news-insights/octoverse/octoverse-a-new-developer-joins-github-every-second-as-ai-leads-typescript-to-1/)
- GitHub — [Copilot for Business is now available](https://github.blog/news-insights/product-news/github-copilot-for-business-is-now-available/) (2023 — source of the 46% / 61% figures)
- Uplevel Data Labs — [AI for Developer Productivity: What Now?](https://uplevelteam.com/blog/ai-for-developer-productivity)
- CodeRabbit — [State of AI vs Human Code Generation Report](https://www.coderabbit.ai/blog/state-of-ai-vs-human-code-generation-report)
- Cortex — [Engineering in the Age of AI: 2026 Benchmark Report](https://www.cortex.io/post/ai-is-making-engineering-faster-but-not-better-state-of-ai-benchmark-2026)
- Google DORA — [Announcing the 2024 DORA report](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report)
- DORA 2025 — [State of AI-assisted Software Development](https://dora.dev/research/2025/dora-report/) (instability quote, [verbatim via RedMonk](https://redmonk.com/rstephens/2025/12/18/dora2025/))
- GitClear — [AI Copilot Code Quality: 2025 Data](https://www.gitclear.com/ai_assistant_code_quality_2025_research)
- Stack Overflow — [2025 Developer Survey: AI](https://survey.stackoverflow.co/2025/ai/) and [2024 Developer Survey: AI](https://survey.stackoverflow.co/2024/ai)
- Sonar — [Sonar Data Reveals Critical "Verification Gap" in AI Coding](https://www.sonarsource.com/company/press-releases/sonar-data-reveals-critical-verification-gap-in-ai-coding/)
- METR — [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)
- NYU — Pearce et al., [Asleep at the Keyboard? Assessing the Security of GitHub Copilot's Code Contributions](https://arxiv.org/abs/2108.09293) (arXiv:2108.09293)
- Stanford — Perry et al., [Do Users Write More Insecure Code with AI Assistants?](https://arxiv.org/abs/2211.03622) (arXiv:2211.03622)
- Veracode — [2025 GenAI Code Security Report](https://www.veracode.com/blog/genai-code-security-report/) (log-injection figure [via Help Net Security](https://www.helpnetsecurity.com/2025/08/07/create-ai-code-security-risks/))
- Checkmarx — Future of Application Security in the Era of AI ([via Infosecurity Magazine](https://www.infosecurity-magazine.com/news/majority-of-orgs-ship-vulnerable/))
- Harness — [The State of AI in Software Engineering 2025](https://www.harness.io/the-state-of-ai-in-software-engineering)
- CNBC — [AI was behind over 50,000 layoffs in 2025](https://www.cnbc.com/2025/12/21/ai-job-cuts-amazon-microsoft-and-more-cite-ai-for-2025-layoffs.html)
- IEEE Spectrum — [AI Shifts Expectations for Entry Level Jobs](https://spectrum.ieee.org/ai-effect-entry-level-jobs) (BLS programmer-employment + SignalFire entry-level data)
- Salesforce Ben — [Salesforce Will Hire No More Software Engineers in 2025, Says Marc Benioff](https://www.salesforceben.com/salesforce-will-hire-no-more-software-engineers-in-2025-says-marc-benioff/)
- Fast Company — [Klarna tried to replace its workforce with AI](https://www.fastcompany.com/91468582/klarna-tried-to-replace-its-workforce-with-ai)
- CNBC — [Shopify CEO: Prove AI can't do jobs before asking for more headcount](https://www.cnbc.com/2025/04/07/shopify-ceo-prove-ai-cant-do-jobs-before-asking-for-more-headcount.html)
- Harvard Business Review — [Companies Are Laying Off Workers Because of AI's Potential—Not Its Performance](https://hbr.org/2026/01/companies-are-laying-off-workers-because-of-ais-potential-not-its-performance)
- Forrester (Predictions 2026) — [AI layoffs backfire: 55% of employers admit regret](https://hrexecutive.com/the-ai-layoff-trap-why-half-will-be-quietly-rehired/)
- Addy Osmani — [The 70% Problem: Hard Truths About AI-Assisted Coding](https://addyo.substack.com/p/the-70-problem-hard-truths-about)
- Kent Beck — [Augmented Coding: Beyond the Vibes](https://newsletter.kentbeck.com/p/augmented-coding-beyond-the-vibes)
- DHH — [Lex Fridman Podcast #474 transcript](https://lexfridman.com/dhh-david-heinemeier-hansson-transcript)
- ThoughtWorks — [Technology Radar: Complacency with AI-generated code](https://www.thoughtworks.com/en-us/radar/techniques/complacency-with-ai-generated-code)
- Faros AI — [The AI Productivity Paradox Research Report](https://www.faros.ai/blog/ai-software-engineering)
