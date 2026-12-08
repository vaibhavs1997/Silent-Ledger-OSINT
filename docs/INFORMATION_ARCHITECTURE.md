# Information Architecture

## Proposed top-level structure

```text
/
├── briefing/                 Latest public intelligence
├── briefs/                   Individual research briefs
├── topics/                   Geopolitics, economics, technology, resources
├── regions/                  India, South Asia, and other country/region pages
├── vault/                    Indicator catalog and historical data
├── reports/                  Paid or gated research products
├── archive/                  Searchable chronological archive
├── signals/                  Monitored developments and alerts
├── about/                    Methodology and editorial standards
├── sources/                  Source and data provenance policy
├── membership/               Future membership proposition
└── contact/                  Research and corporate inquiries
```

## Existing URLs to preserve

- `/`
- `/briefs/supply-chain-fragmentation.md`
- `/vault`
- `/about`
- `/data/metrics.json`

If article URLs are normalized later, retain the existing path with a permanent redirect and update internal links, feeds, and canonical metadata together.

## Navigation principles

- Primary navigation should expose Briefing, Topics, Regions, Vault, and About.
- Reports and Membership should be visible only when real products exist.
- Every article should link to its topic, geography, sources, and related research.
- Search should be available from all content-heavy pages.
