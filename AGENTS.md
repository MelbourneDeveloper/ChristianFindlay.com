<!-- agent-pmo:2c6a5ba -->
# ChristianFindlay.com — Agent Instructions

> **ACT AUTONOMOUSLY.** When something is ambiguous, pick the most reasonable default, note the
> assumption, and keep working to completion. Don't stop to ask questions.

## Project Overview

The source for **[ChristianFindlay.com](https://www.christianfindlay.com)** — Christian Findlay's
personal Flutter/.NET blog and website. It is a **[Jekyll](https://jekyllrb.com/) static site**
(Ruby) deployed to GitHub Pages on every push to `main`. Blog posts are Markdown in
[`site/_posts/`](site/_posts).

Build and serve locally: `make build`, then `make serve` (or `cd site && ./serve.sh`).

## Writing Style

- Write like Christian Findlay. **LOAD MULTIPLE EARLY BLOG POSTS INTO YOUR CONTEXT** before you write.
- Don't use common AI terms like "load bearing".
- Don't use passive voice unnecessarily.
- Don't join clauses with an emdash. Full stops exist for a reason.
- Use direct pronouns: "you", "they".

## Factual Correctness & Citation

- Every factual claim must be **verifiable and correct**. No guessing, no invented statistics.
- **Always cite an authoritative primary source and link directly to it** — the original paper,
  spec, official documentation, or first-party announcement. Never link a blog that summarises a
  source when you can link the source itself.
- If you can't find an authoritative source for a claim, cut the claim.

## CSS / Front-End

- **Consolidate CSS and remove duplicates.** Search existing styles before adding new ones —
  reuse over re-declare.
- **Don't name CSS after the section it appears in.** Give classes generic, reusable names so a
  class works anywhere on the site.
- Prose pages (blog, docs) use `prose` classes for all prose elements.
- Max CSS budget ~1.8k LOC.

## SEO + AI Search

When writing or editing web content, optimise for SEO and AI search:
- [Succeeding in Google's AI search experiences](https://developers.google.com/search/blog/2025/05/succeeding-in-ai-search)
- [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)

`site/llms.txt`, `site/llms-full.txt`, `site/robots.txt`, and the sitemap (jekyll-sitemap) are part
of the AI/SEO surface — keep them current when content structure changes.

## Repo Structure

```
.
├── site/                       # Jekyll site root
│   ├── _config.yml             # Jekyll config (theme: minima, plugins, pagination)
│   ├── _posts/                 # Blog posts (Markdown)
│   ├── _layouts/  _includes/   # Templates
│   ├── _authors/  _data/       # Collections / data
│   ├── assets/                 # CSS, JS, images
│   │   └── js/repos/           # Dart browser app -> compiled to ../repos.js
│   ├── llms.txt / llms-full.txt / robots.txt
│   └── serve.sh                # local build + serve helper
├── .github/workflows/jekyll.yml  # build + deploy to GitHub Pages on push to main
├── Makefile
├── CNAME                       # christianfindlay.com
└── README.md
```

## Git

- **Do not run git commands unless explicitly requested.**

If requested:

- Direct pushes to `main` build and deploy to GitHub Pages. Keep `main` always-deployable.
- Never list the agent as a commit co-author.
