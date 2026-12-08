# Silent Ledger OSINT — System Architecture

## Directory Structure
```text
silent-ledger-osint/
├── .github/workflows/
│   └── fetch-data.yml       # Cron job running Python scraper every 24h
├── public/
│   └── data/
│       └── metrics.json     # Auto-updated geopolitical/economic indicators
├── scripts/
│   ├── fetch_data.py        # Python script fetching external APIs
│   └── requirements.txt     # Python dependencies (requests)
├── src/
│   ├── components/
│   │   ├── MetricCard.astro # Displays single JSON metric in monospace
│   │   └── ExecSummary.astro# Amber-bordered executive summary box
│   ├── content/
│   │   ├── config.ts        # Zod schema for Markdown frontmatter
│   │   └── posts/           # All intelligence briefs (.md)
│   ├── layouts/
│   │   └── BaseLayout.astro # Global dark theme, fonts, header, footer
│   └── pages/
│       ├── index.astro      # "The Briefing" (3 metric cards + latest posts)
│       ├── briefs/          # Individual article dynamic routes
│       ├── vault.astro      # "Data Vault" (Full tables & historical metrics)
│       └── about.astro      # Anonymous methodology statement
└── ARCHITECTURE.md
```

## Markdown Post Frontmatter Schema (`src/content/posts/*.md`)
Every new article `.md` file MUST use this exact YAML frontmatter structure:

```yaml
---
title: "Title of the Intelligence Brief"
date: 2026-12-08
category: "Geopolitics & Strategy" # Allowed: "Geopolitics & Strategy" | "Economic Warfare" | "Historical Parallels"
executiveSummary: "A 2-3 sentence objective summary of the core thesis and data signals."
tags: ["semiconductors", "supply-chain", "europe"]
status: "published" # Allowed: "draft" | "published"
---
```
