# Silent Ledger OSINT

An editorial intelligence dossier built with Astro and Tailwind CSS. The project presents concise open-source intelligence briefs alongside a small register of geopolitical and economic indicators.

## Stack

- Astro with static site generation
- Tailwind CSS with `@tailwindcss/typography`
- Astro Content Collections with Zod frontmatter validation
- Python adapters for approved scheduled indicator updates with validation and last-known-good preservation

## Local development

```bash
npm install
npm run dev
```

The local site runs at `http://localhost:4321/`.

## Production build

```bash
npm run build
npm run preview
```

## Project structure

```text
src/
├── components/       Reusable metric and executive-summary components
├── content/          Validated Markdown intelligence briefs
├── layouts/          Global dark editorial layout
└── pages/            Briefing, article, vault, and about pages
public/data/          Static indicator data
scripts/              Data-fetching automation stub
.github/workflows/    Scheduled data workflow
```

## Content briefs

Add Markdown briefs to `src/content/posts/` using the schema defined in `src/content/config.ts`:

```yaml
---
title: "Title of the Intelligence Brief"
date: 2026-12-08
category: "Geopolitics & Strategy"
executiveSummary: "A concise objective summary."
tags: ["topic", "region"]
status: "published"
---
```

Allowed categories are `Geopolitics & Strategy`, `Economic Warfare`, and `Historical Parallels`. Status values are `draft` and `published`.

## Data automation

The scheduled GitHub Actions workflow runs `scripts/fetch_data.py` every 24 hours. It fetches approved Treasury and World Bank data into a validated static snapshot, uploads the candidate snapshot/report as an artifact, and does not commit or push automatically. Restricted or unapproved indicators remain unavailable.
