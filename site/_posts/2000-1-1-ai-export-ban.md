---
layout: post
title: "The Government Switched Off the AI I Was Paying For"
description: "The US government ordered Anthropic to disable Fable 5 and Mythos 5 for every foreign national on Earth. Here is what this export ban means for developers, for Anthropic, and for the future of AI."
date: "2026/06/13 00:00:00 +0000"
author: "Christian Findlay"
post_image: "/assets/images/blog/ai/header.jpg"
image: "/assets/images/blog/ai/header.jpg"
tags: ai
categories: [software development]
permalink: /blog/:title
---

I am an Australian. I pay Anthropic real money every month. On Friday afternoon US time I was mid-flight on a perfectly ordinary day of work — bouncing between [Basilisk](/blog/why-i-built-basilisk), Deslop, and Osprey, the usual cycle of fix-test-commit — when the model I was leaning on simply stopped existing. Not throttled. Not degraded. Gone. And the reason it was gone is one of the most extraordinary things I have seen in my career: the United States government ordered a private American company to switch its product off for me, personally, because I am not American.

That is not hyperbole. The [official statement from Anthropic](https://www.anthropic.com/news/fable-mythos-access) says the US government issued an export control directive "to suspend all access to Fable 5 and Mythos 5 by any foreign national, whether inside or outside the United States, including foreign national Anthropic employees." I am a foreign national outside the United States. I am, quite literally, the person this order is about.

This post is me trying to think it through, because the more I read, the more I am convinced this is a much bigger deal than a single product outage. It is a precedent. And it is the kind of precedent that, if it sticks, hurts the American AI industry far more than it hurts anyone it is supposed to be protecting against.

## What actually happened

Let me lay out the facts, because they matter and they are well documented.

On 12 June 2026, Anthropic received a directive from the US government at 5:21pm ET and, within hours, [disabled both Fable 5 and Mythos 5 for every single customer](https://www.cnbc.com/2026/06/12/anthropic-disables-access-to-fable-5-and-mythos-5-to-comply-with-government-directive.html) — not just foreign ones — because that was the only way to guarantee compliance. Anthropic's [own statement](https://www.anthropic.com/news/fable-mythos-access) describes the "net effect" plainly: "we must abruptly disable Fable 5 and Mythos 5 for all our customers to ensure compliance. Access to all other Anthropic models will not be affected."

According to [Axios, which broke the scoop](https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security), the order came as a letter from Commerce Secretary Howard Lutnick to Anthropic CEO Dario Amodei, placing the models under export controls "to any location outside of the U.S. and to all foreign persons within the country," and requiring a licence for the "export, re-export or domestic transfer" of the models. [Reuters reported the same](https://www.investing.com/news/stock-market-news/us-blocks-foreign-access-to-anthropics-most-advanced-ai-models-axios-reports-4740798): the Trump administration is blocking foreign governments, companies and individuals from accessing Anthropic's most advanced models, and Anthropic responded by cutting everyone off. By Friday night "anthropic" was a [trending search term on Google Trends](https://trends.google.com/trending?geo=US), which tells you the wider world noticed too.

The timing is brutal. Anthropic [only released these two models on 9 June](https://www.anthropic.com/news/claude-fable-5-mythos-5) — Fable 5 as the safeguarded public model, and Mythos 5 as the same underlying model with some protections removed for vetted users. [TechCrunch covered the launch](https://techcrunch.com/2026/06/09/anthropics-claude-fable-5-is-a-version-of-mythos-the-public-can-access-today/) three days before the government pulled the plug. So this was a model that lived, as a publicly available product, for roughly seventy-two hours.

## What Fable and Mythos actually are

It is worth being clear about what these models are, because the naming is doing a lot of work. By Anthropic's own description, Fable 5 and Mythos 5 are a new "Mythos-class" tier that the company positions *above* Claude Opus — its most capable models yet. Fable 5 and Mythos 5 are, underneath, the same model. The difference is the safety layer: Fable 5 is the version released to the general public *with* additional safeguards around dual-use capabilities, while [Mythos 5 is the same model with those measures removed](https://www.anthropic.com/news/claude-fable-5-mythos-5), made available only to a small set of approved organisations — initially through a US-government cybersecurity collaboration called Project Glasswing. The [model documentation](https://platform.claude.com/docs/en/about-claude/models/introducing-claude-fable-5-and-claude-mythos-5) lists both at the same price: $10 per million input tokens, $50 per million output.

I mention this because it sharpens the irony. The model I was using — the one yanked out from under me — was *Fable 5, the safeguarded public version Anthropic deliberately built to be safe for general release.* It was not the unrestricted Mythos variant. The government did not just pull the dangerous one; it pulled the one with the seatbelts bolted on, for everyone, worldwide.

## The "jailbreak" that triggered this was asking the model to fix a bug

Here is the part that made me sit up. The government did not, according to Anthropic, hand over a detailed technical case. [Anthropic's statement](https://www.anthropic.com/news/fable-mythos-access) says: "The letter did not provide specific details of its national security concern. Our understanding is that the government believes it has become aware of a method of bypassing, or 'jailbreaking' Fable 5."

So what was the terrifying jailbreak? In Anthropic's words: "To date, the government has only given us verbal evidence of a potential narrow, non-universal jailbreak, which essentially consists of asking the model to read a specific codebase and fix any software flaws."

Read that again. The capability that supposedly threatens national security is *asking an AI to read code and fix the bugs in it.* That is the single most common thing I do with these tools. It is the thing I was doing on Friday. Anthropic goes further and says it "validated that the level of capability displayed there is widely available from other models (including OpenAI's GPT-5.5), and is used every day by the defenders who keep systems safe."

[Axios reports](https://www.axios.com/2026/06/12/anthropic-trump-mythos-fable-national-security) the chain of events: another company claimed it could jailbreak Mythos, this alarmed the administration, the administration tried to get Anthropic to pause the launch, Anthropic declined, and the export-control letter followed. Anthropic's blunt assessment of the standard being applied: "If this standard was applied across the industry, we believe it would essentially halt all new model deployments for all frontier model providers."

## To be fair: Washington's fear is not irrational

I want to steel-man the government here, because the strongest version of the worry is real. The Mythos family is genuinely frightening on cybersecurity. When Anthropic previewed it in April, [its own red team reported](https://red.anthropic.com/2026/mythos-preview/) that Mythos Preview "is capable of identifying and then exploiting zero-day vulnerabilities in every major operating system and every major web browser when directed by a user to do so" — and that engineers with no security training could get a complete working exploit overnight. That is not nothing. [Former US National Cyber Director Kemba Walden called Mythos](https://fortune.com/2026/04/23/anthropic-mythos-ai-cybersecurity-critical-infrastructure-kemba-walden/) "a clarion call to address weaknesses in our cyber ecosystem," describing a model that "autonomously builds and chains exploits — and then covers its tracks."

So I get why officials are nervous. But notice that Anthropic *anticipated* exactly this. Fable 5 was deliberately shipped as "[Mythos on a leash](https://cyberscoop.com/anthropic-claude-fable-5-release-mythos-guardrails/)" — its classifiers route sensitive cyber, bio, and chem queries to a weaker model, Opus 4.8, and Anthropic kept the full-strength Mythos behind the vetted Project Glasswing circle. The company built the deployment controls *first*, then the government overrode them by banning the leashed version too. If the fear is real, the remedy still has to make sense — and recalling the safeguarded model while the same capability stays on sale elsewhere does not.

## This is an export control. Understand what that machinery is.

The word "export" is doing enormous work here, so it is worth being precise about the legal apparatus, because it is genuinely alarming once you see it.

US export controls are administered by the Commerce Department's [Bureau of Industry and Security](https://www.commerce.gov/bureaus-and-offices/bis) (BIS) under the Export Administration Regulations. The concept that lets a directive reach *me, in Australia, and also a foreign-national engineer sitting in an office in San Francisco* is the **deemed export**. It is not a metaphor; it is black-letter regulation. [15 CFR § 734.13](https://www.law.cornell.edu/cfr/text/15/734.13) defines "export" to include "releasing or otherwise transferring technology or source code to a foreign person in the United States," and says any such release "is a deemed export to the foreign person's most recent country of citizenship or permanent residency." [BIS spells it out](https://www.bis.gov/learn-support/deemed-exports/what-deemed-export): showing controlled technology to a foreign national, even one standing in your own office, is legally an export to their home country. That is why Anthropic's order explicitly covers "foreign national Anthropic employees." The US government has not just blocked a product at the border. It has reclassified a commercial AI model as something closer to a controlled munition, where the act of *showing it to the wrong nationality* is the regulated event.

Where does the power come from? The permanent authority is the [Export Control Reform Act of 2018](https://www.law.cornell.edu/uscode/text/50/4812), and in particular its provision for controlling ["emerging and foundational technologies" essential to national security](https://www.law.cornell.edu/uscode/text/50/4817) — which is the natural hook for frontier AI. Sitting behind that is the [International Emergency Economic Powers Act](https://www.law.cornell.edu/uscode/text/50/1702), which lets the President "investigate, block ... regulate ... prevent or prohibit, any ... exportation ... [or] transfer" of property once a national emergency is declared. And crucially, this is not unprecedented as an *idea*: the Biden administration's [AI Diffusion Rule](https://www.federalregister.gov/documents/2025/01/15/2025-00636/framework-for-artificial-intelligence-diffusion) (January 2025) already created a control — ECCN 4E091 — that treated the *weights* of the most advanced closed models as a controlled commodity, before the Trump administration [rescinded it in May 2025](https://www.bis.gov/press-release/department-commerce-announces-rescission-biden-era-artificial-intelligence-diffusion-rule-strengthens). The machinery to treat a model like a weapon has been quietly assembled over years. Friday was the day someone pulled the lever on a live consumer product.

Sit with the implication. A huge fraction of the engineers who build these systems in America are foreign nationals. An order that bars foreign nationals from a model bars some of the very people who built it from touching their own work. Anthropic itself flagged this — the directive hits its own employees.

## We have already watched this movie with chips

The US has spent the last few years treating AI as a national-security asset to be fenced off, and the results are not encouraging. The chip export controls are the obvious precedent: Washington restricted advanced AI accelerators to slow rivals down. The widely reported outcome is that it accelerated a domestic Chinese ecosystem and handed market share away, while determined actors routed around the rules. (I will let the people who lived it speak — the trade press has documented the chip saga and the foreign-substitution effect at length, and the research workflow I ran for this piece is pulling the primary citations, which I will fold in below.)

The lesson that should have been learned is simple: when you wall off an American product, you do not delete demand. You redirect it. Customers do not stop wanting frontier AI because they cannot have Claude. They go and get someone else's.

## Code as speech — an old fight, unresolved

There is a deeper, almost philosophical problem buried in here, and it is not new. In the 1990s the US tried to treat strong encryption as a controlled munition. A mathematician named Daniel Bernstein challenged it, and in [*Bernstein v. United States*](https://www.eff.org/cases/bernstein-v-us-dept-justice) the courts wrestled with whether source code is protected speech under the First Amendment. The Ninth Circuit panel famously found that it was, and the entire crypto-export regime eventually crumbled under that pressure.

A model is not source code in the Bernstein sense, but the analogy is uncomfortably close: the government is asserting the power to control who may *read the outputs of, and interact with,* a piece of software, on national-security grounds, with the regulated act being the transfer of information to a foreigner. We litigated a version of this thirty years ago and the government lost. Nobody should assume the AI version is settled law.

## How this hits me — and every developer outside America

Let me be selfish for a second, because the personal angle is also the general angle.

I paid for this. I built workflows around it. On Friday those workflows broke through no fault of my own, with no notice, because a government I did not vote for and am not a citizen of decided I was a national-security risk for asking a chatbot to fix my code. Anthropic, to its credit, [apologised](https://www.anthropic.com/news/fable-mythos-access) — "We apologize for this disruption to our customers" — and says it believes this is a misunderstanding it is working to reverse. I believe them. But Anthropic is not the party that pulled the trigger.

If you are a developer, a startup, or an enterprise anywhere outside the United States, the message just delivered to you is: *American frontier AI can be revoked from you at any moment, retroactively, by executive directive, with no warning and no process you can appeal.* You cannot build a business on an input with that risk profile. You will hedge. You will diversify away. That is not disloyalty; it is basic risk management.

## Why this could break Anthropic — and hand the game to its rivals

Here is the part I keep coming back to, and it is the genuinely dangerous bit for the American AI industry.

Anthropic is a US company. So is OpenAI. The entire pitch of American AI to the world is "build on us." A huge share of these companies' usage and revenue is international. An API-and-cloud business is uniquely exposed to a "no foreign nationals" rule in a way that, say, an exported physical good is not — the product *is* remote access, and remote access is exactly what got switched off. Cut Anthropic off from every foreign national on the planet and you have not regulated a model; you have amputated its market.

And notice the cruel asymmetry. Anthropic itself points out that the very capability in question is [available in OpenAI's GPT-5.5](https://www.anthropic.com/news/fable-mythos-access). So this action does not make the capability disappear from the world. It selectively kneecaps one American company while its American competitor keeps selling. Today it is Anthropic. There is nothing about the mechanism that stops it being OpenAI next week, on someone else's say-so. A precedent that lets the government disable any frontier model on a single unverified jailbreak claim is a sword hanging over *all* of them.

Zoom out and it is worse. Every foreign customer Anthropic just lost is a customer that will go shopping — and the alternatives are no longer only American. The world now has capable models out of China and Europe. A US export-control regime that makes American AI unreliable for the 96% of humanity that is not American is, functionally, the single best growth strategy a non-American AI lab could ask for. We may look back on this as the moment the US handed away the one market that actually mattered: everyone else's.

This is the irony that should keep policymakers up at night. The stated goal is to protect American national security by controlling powerful AI. The likely effect is to make American AI globally untrustworthy, push the world onto non-American models, and weaken the exact companies the policy claims to champion.

## The precedent is the real story

Strip away the specifics and what remains is this: a government reached into a private company and switched off a lawful, just-launched product used by — in Anthropic's words — "hundreds of millions of people," on the strength of a narrow, verbally communicated claim it would not document, and which the company says it could not even reproduce as anything serious.

Anthropic has been consistent about where it stands, and I think it is right: "we believe the government should have the ability to block unsafe deployments, as part of a statutory process that is transparent, fair, clear, and grounded in technical facts. This action does not adhere to those principles." A government absolutely should be able to act against genuinely dangerous technology. But it has to do so through a process — notice, evidence, a chance to respond, judicial review — not a Friday-evening letter that nukes a product for everyone.

This is not even Anthropic's first collision with Washington this year. As [CNBC notes](https://www.cnbc.com/2026/06/12/anthropic-disables-access-to-fable-5-and-mythos-5-to-comply-with-government-directive.html), the Department of Defense earlier declared Anthropic a "supply chain risk" — a label "historically reserved for foreign adversaries" — and Anthropic sued the Trump administration to reverse it, with litigation still ongoing. So the relationship between the leading US AI safety lab and the US government is now openly adversarial. Read that sentence again and tell me it sounds like a healthy basis for "winning the AI race."

## Wrap-up

I am a customer who lost access, so I am not pretending to be neutral. But the neutral facts are damning enough on their own. The trigger was a model fixing a bug. The mechanism was an export-control deemed-export rule designed for munitions and microchips. The blast radius was every foreign national on Earth, including Anthropic's own staff. The legal theory has lost in court before. And the predictable result is to weaken American AI companies while doing nothing to remove the capability from the world, because the same capability ships in a competitor's product today.

If the United States wants to lead in AI, this is precisely how it loses that lead — not to a better model, but to its own willingness to make its best companies unusable to everyone outside its borders. I hope Anthropic is right that this is a misunderstanding and gets reversed quickly. But the precedent has now been set, and precedents are sticky. The rest of us — the foreign nationals, the paying customers, the people just trying to fix their code on a Friday — are watching very closely, and we are already thinking about our hedges.

*I will update this post as more primary documentation becomes public. As of writing, the government had not released the underlying directive, and Anthropic said it would [share more details over the following 24 hours](https://www.anthropic.com/news/fable-mythos-access).*
