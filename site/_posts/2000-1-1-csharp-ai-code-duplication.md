---
layout: post
title: "Your AI Agent Is Cloning Your C# Code: Duplicate Detection for AI-Generated .NET"
date: "2026/07/04 00:00:00 +0000"
author: "Christian Findlay"
post_image: "/assets/images/blog/ai-slopgeddon/header.webp"
image: "/assets/images/blog/ai-slopgeddon/header.webp"
tags: csharp ai code-quality dotnet
description: "AI coding agents copy-paste C# instead of reusing it, and the clones are measurable. Here's why .NET codebases need live duplicate detection wired into the agent loop, and how Deslop's tree-sitter clone detection catches AI slop before it lands."
keywords: [C# code duplication, AI code clones C#, duplicate code detection .NET, Deslop C#, clone detection AI generated code, C# code quality AI, tree-sitter clone detection, MCP duplicate detection, .NET AI slop, copy paste detection C#]
categories: [dotnet]
permalink: /blog/:title
---

AI agents constantly duplicate code. You can write all the instructions and skills you like but it's going to keep happening for a simple reason: the agent can't read the entire codebase into its context. Unless you have a tiny codebase, the agent just **can't** know about every single function or variable. That's why it keeps duplicating code — and it isn't just my anecdote. A [2025 empirical study of three commercial AI code generators](https://dl.acm.org/doi/10.1145/3729397) found they "risk ... propagating vulnerable code resulting from cloning code." C# is particularly susceptible to this problem for several reasons that I will go into, but there is a simple solution: [Deslop](https://deslop.live). Let me tell you about it, or just [try it out in Vscode](https://marketplace.visualstudio.com/items?itemName=Nimblesite.deslop-live).

Let's say there is a `GetUserAsync` method. Two hundred lines later the AI is going to duplicate the function and paste the same method body back in with three tokens renamed. Then products. Then invoices. By the end of the sprint you have five copies of the same HTTP-call-plus-deserialise dance. Each one is a place a future bug can hide. This is bloating the hell out of C# codebases. The feature works. The debt is invisible until the day you change the retry policy in one of the five and forget the other four.

This is a **objectively** measurable problem, it's getting worse. Unlike most of the AI-quality issues, it has a clean, mechanical fix. This post is about why C# codebases are especially exposed to AI-generated duplication, what "duplicate" even means once you get precise about it, and how a live duplicate-detection loop stops the clone *before* it lands rather than flagging it in review three weeks later.

## The Duplication Problem is Objectively Measurable

Let's start with the industry-wide numbers, because they're stark. [GitClear's 2025 analysis](https://www.gitclear.com/ai_assistant_code_quality_2025_research) of 211 million changed lines — from repositories owned by Google, Microsoft, Meta and a stack of enterprises — found that refactored code **collapsed from 25% of all changed lines in 2021 to below 10% in 2024**, copy-pasted code rose from 8.3% to 12.3%, and code clones **quadrupled**. For the first time in their dataset's history, "copy/paste" overtook "moved" code. Read that again: developers now duplicate more code than they refactor. That inversion lines up precisely with the mainstream arrival of AI coding assistants.

The academic literature is catching up to the same conclusion, and it's worth a glance because it names the mechanism. A 2025 FSE paper, [*An Empirical Study of Code Clones from Commercial AI Code Generators*](https://dl.acm.org/doi/10.1145/3729397), reports Type-1 and Type-2 clone rates "up to 7.50%" in the output of commercial generators and spells out the downstream risks — bug propagation and vulnerability propagation across the copies. [*Code Copycat Conundrum: Demystifying Repetition in LLM-based Code Generation*](https://arxiv.org/abs/2504.12608) (2025) studied 19 code LLMs and found repetition "across character, statement, and block levels." In other words: the models don't just occasionally repeat themselves; repetition is a structural property of how they generate.

Why does this happen? Because an LLM has no memory of what it wrote 200 lines ago and no incentive to go find it. Reuse requires *knowing the canonical version exists and where it lives*. Regeneration requires nothing. Faced with "write a method that fetches an order," the cheapest path for the model is to emit the shape it has emitted a thousand times before — not to `grep` your solution for the near-identical method it wrote ten minutes earlier. Writing code became nearly free, so duplicating it became nearly free too. The cost didn't disappear; it moved downstream to maintenance, where it always hurts more.

## Why C# gets hit harder than most

C# is a gift to a copy-paste machine. The language and its frameworks are full of near-identical, boilerplate-shaped code that differs only in a type name or a string:

```csharp
public async Task<Result<User, ApiError>> GetUserAsync(int id, CancellationToken ct)
{
    using var response = await _http.GetAsync($"/users/{id}", ct);
    var body = await response.Content.ReadAsStringAsync(ct);
    return response.IsSuccessStatusCode
        ? JsonSerializer.Deserialize<User>(body, _json)
        : new ApiError((int)response.StatusCode, body);
}

// ...somewhere further down, the agent needs orders. It does NOT reuse the above.
// It regenerates it — identical control flow, three tokens changed:
public async Task<Result<Order, ApiError>> GetOrderAsync(int id, CancellationToken ct)
{
    using var response = await _http.GetAsync($"/orders/{id}", ct);
    var body = await response.Content.ReadAsStringAsync(ct);
    return response.IsSuccessStatusCode
        ? JsonSerializer.Deserialize<Order>(body, _json)
        : new ApiError((int)response.StatusCode, body);
}
```

That second method is a textbook clone. Every `async` service method, every controller action, every DTO-to-entity mapping, every `IOptions<T>` getter, every guard-clause preamble, every "loop the rows and build the list" block is a candidate. And the framework encourages families of them: repository-per-entity, handler-per-command, endpoint-per-resource. AI agents produce these families faster than any human ever could, and each new member is a paste, not a reference.

Here's the uncomfortable bit for anyone who thinks their existing tooling has this covered: **it doesn't.** [`dotnet format`](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-format) fixes whitespace and style. [Roslyn analyzers](https://learn.microsoft.com/en-us/dotnet/fundamentals/code-analysis/overview) catch rule violations — an unawaited task, a disposed-object misuse. Neither of them knows that you wrote the same method twice under two different names. Duplication isn't a *rule* violation; it's a *relationship* between two spans of code that live in different files, and nothing in the standard .NET toolchain is looking for that relationship as you type. So the clones accumulate silently, and the first time anyone notices is when a reviewer squints at a PR and thinks "haven't I seen this before?" — if they notice at all.

## "Duplicate" is a spectrum, and the research already mapped it

Before you can detect clones you have to define them, and the software-engineering literature has been precise about this for a long time. The standard taxonomy — the same one deslop's output is built around — sorts clones into four types. Straight from the [research background](https://deslop.live/docs/research-background/):

- **Type-1** — "Exact copied text except layout or comments"
- **Type-2** — "Same structure with renamed identifiers or changed literals"
- **Type-3** — "Near-miss clone with inserted, deleted, or changed statements"
- **Type-4** — "Similar behavior with different syntax or structure"

The `GetOrderAsync` example above is a Type-2 clone: same structure, renamed identifiers. These are the ones AI produces in bulk. Type-4 is the sneaky one — two implementations that do the same thing by different routes — and it's the type no text-matching tool can catch, because there's no shared text to match.

The foundational insight for catching Types 1–3 goes back to Baxter et al.'s 1998 [*Clone Detection Using Abstract Syntax Trees*](https://ieeexplore.ieee.org/document/738528): parse the code into a syntax tree, normalise away the irrelevant spelling, and compare *structure* rather than characters. That's the difference between a tool that gets fooled by a renamed variable and one that isn't. Everything modern layers on top — token fingerprinting via MinHash ([Broder, 1997](https://ieeexplore.ieee.org/document/666900)), sub-linear candidate lookup via LSH, and lately semantic embeddings for Type-4 — but the AST idea is the load-bearing one, and it's why "just diff the files" was never going to work.

## Prevention beats cleanup: catching the clone before it lands

This is where the approach that actually fits the AI workflow comes in, and it's a shift in *when* you detect, not just *how*. The tool I'll use to make it concrete is [Deslop](https://deslop.live) — full disclosure, we build it at [Nimblesite](https://nimblesite.co) — but the principle stands on its own regardless of which tool you reach for. Its one-line thesis is the whole point:

> "Your agent is about to copy-paste. *Deslop tells it not to.*"

Deslop runs as a live [LSP](https://microsoft.github.io/language-server-protocol/) + [MCP](https://modelcontextprotocol.io/) server in your workspace, streaming duplicate-code signals into Claude Code, Cursor, Copilot and friends *as they type*. Its guiding principle, stated flatly in the [agent docs](https://deslop.live/docs/for-ai/), is:

> "Deslop earns its keep through **prevention**, not cleanup."

The mechanism matters, and it's genuinely interesting for a C# audience: deslop does **not** use Roslyn. [Every language ships a grammar via tree-sitter](https://deslop.live/docs/how-it-works/), and "No source-level regex touches this pipeline — ever." On top of the parsed AST it runs three independent similarity passes, each producing a score in `[0,1]`:

- a **structural** pass — a bottom-up BLAKE3 Merkle hash of every AST subtree, which nails Type-1 and Type-2 clones because it normalises identifiers away before hashing;
- a **token** pass — MinHash/LSH over k-grams of node kinds, which catches Type-3 near-misses where the structure has drifted but the token bag hasn't;
- an optional **embedding** pass — cosine similarity from a semantic model, which is the only thing that reaches Type-4.

Those three are combined into one number. The [fusion is deliberately additive](https://deslop.live/docs/how-it-works/), not an average:

> "the fused score is `clamp(structural + token_jaccard + embedding_cos, 0, 1)`"

and a pair only becomes a reported clone when "the fused score crosses `FUSED_THRESHOLD = 0.85`." The signal-to-clone-type mapping is explicit in the docs — structural for "Identical code [Type-1/2]", token for "Nearly identical code [Type-3]", embeddings for "Same behavior, different code [Type-3/4]" — so the output isn't a black box; it tells you *why* two spans were flagged.

Now the part that makes this an AI tool and not just another linter. Because it's exposed over MCP, the agent can ask *before it writes*. The intended loop, from the [agent guide](https://deslop.live/docs/for-ai/), is:

> "`signals.fused ≥ 0.85`, or bucket `identical` / `nearly_identical` → **do not write the copy.**"
>
> "`0.6 ≤ fused < 0.85` → read the canonical occurrence and bias toward reuse."
>
> "`signals.fused < 0.6`, or an empty response → proceed with authoring."

Concretely: before your agent emits `GetOrderAsync`, it calls `find-similar` with the snippet, gets back the existing `GetUserAsync` cluster at a fused score above 0.85, and reuses or parametrises it instead of pasting a fifth copy. The homepage puts it best: "Agent matches a proposed snippet against the live corpus *before* writing it. Existing pattern wins. No duplicate lands." That's the difference between a code-review comment and a clone that never existed.

You wire it into your agent by giving it the rule in an `AGENTS.md` (or `CLAUDE.md`) file, so the check becomes reflexive rather than something you have to remember to ask for:

```markdown
## Before writing any C# method, class, or helper
Call `find-similar` first.
- fused ≥ 0.85, or an `identical` / `nearly_identical` bucket → REUSE it. Do not write a duplicate.
- 0.6 ≤ fused < 0.85 → open the canonical occurrence and bias hard toward reusing it.
- fused < 0.6 or empty → proceed.
```

The full MCP surface is small and purpose-built: [`find-similar`](https://deslop.live/docs/for-ai/) ("**Before** writing new code — does an equivalent already exist?"), `top-offenders` ("Worst clusters in the workspace, worst first"), `cluster-by-id` ("Full member list + signals for one cluster you are about to merge"), `report-for-file` / `report-for-range`, and `schema-doc` for the output schema. You use `find-similar` on the way in and `top-offenders` when you're paying down a backlog.

## It actually understands .NET

A duplicate detector that flagged your generated code as slop would be worse than useless, and this is where C#-specific knowledge earns its place. Deslop hides the files that duplicate *by design*. From the [agent docs](https://deslop.live/docs/for-ai/), report-hidden by default are:

> "any path with a `generated` component…and the suffixes `*.g.cs`, `*.generated.cs`, `*.designer.cs`, `*.pb.cs`, `*.openapi.cs`"

So your protobuf output, your OpenAPI clients, your XAML `.g.cs`, and your designer files don't drown the real signal. It also understands that a pile of repeated `using` directives isn't business-logic duplication — it's a nudge toward a `global using` — and it won't try to "extract a method" out of your `using` block. And when your EF Core migrations trip it up, the config is a one-liner:

```toml
[threshold]
max_duplication_percent = 20

[language.csharp]
report_hide = ["**/Migrations/**/*.cs"]
```

Those are the details that separate a tool built for real .NET repositories from a generic clone detector you'd end up fighting.

## Getting started

Install the editor extension from the [VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=Nimblesite.deslop-live) (or [Open VSX](https://open-vsx.org/extension/Nimblesite/deslop-live) for Cursor/VSCodium), and you get in-editor diagnostics immediately. To give your agent the `find-similar` tool, register the MCP server:

```bash
claude mcp add deslop -s user -- deslop-mcp --root .
```

For a one-shot scan or a CI gate, the CLI (via the [Homebrew tap](https://github.com/Nimblesite/homebrew-tap) or [Scoop bucket](https://github.com/Nimblesite/scoop-bucket)) reads a `.deslop.toml` if present:

```bash
deslop .                    # scan the current directory
deslop ./src --fail-over 20 # exit code 3 if duplication exceeds 20%
```

That `--fail-over` is how you stop the bleeding: fail the build when duplication crosses a threshold, and the clones stop accumulating on `main`. Semantic Type-4 detection is opt-in (`--embeddings auto`, backed by a local model) because it's the expensive pass; the structural and token passes are on by default and catch the overwhelming majority of AI-generated clones.

## Why this matters

The prevailing narrative about AI and code quality is fatalistic — "the models produce slop, learn to live with it." Duplication is the one corner of that story where fatalism is unwarranted, because it's a *solved* problem being *ignored*. We've had AST-based clone detection since 1998. What changed is that we now have a code author who copy-pastes relentlessly and never remembers what it wrote, which makes real-time, in-the-loop detection not a nice-to-have but the natural place to put the check.

If you're running AI agents against a C# codebase — and if you're reading a C# newsletter in 2026, you are — the duplication is happening whether you measure it or not. The choice isn't *whether* your agent clones code; it's whether you find out at type-time, at CI-time, or never. Wire the check into the loop, let the existing pattern win, and stop shipping your fourth copy of `GetOrderAsync`.

The clone you catch before it lands is the only one that never costs you anything.

## Sources & further reading

- Deslop — [homepage](https://deslop.live), [agent guide](https://deslop.live/docs/for-ai/), [how it works](https://deslop.live/docs/how-it-works/), [research background](https://deslop.live/docs/research-background/), and [GitHub](https://github.com/Nimblesite/Deslop)
- GitClear — [AI Copilot Code Quality: 2025 Data](https://www.gitclear.com/ai_assistant_code_quality_2025_research) (refactoring collapse, clone quadrupling)
- Wu et al., [An Empirical Study of Code Clones from Commercial AI Code Generators](https://dl.acm.org/doi/10.1145/3729397), FSE 2025
- Liu et al., [Code Copycat Conundrum: Demystifying Repetition in LLM-based Code Generation](https://arxiv.org/abs/2504.12608), 2025
- Baxter et al., [Clone Detection Using Abstract Syntax Trees](https://ieeexplore.ieee.org/document/738528), ICSM 1998
- Broder, [On the Resemblance and Containment of Documents](https://ieeexplore.ieee.org/document/666900) (MinHash), 1997
