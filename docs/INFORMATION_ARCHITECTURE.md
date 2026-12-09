# Information Architecture

## Public route structure

```text
/
├── intelligence/
│   └── [slug]/              Published intelligence detail
├── categories/
│   └── [slug]/              Centralized category listings
├── vault/                   Demonstration indicators and published data insights
│   └── [slug]/              Published data insight
├── research/                Published dossiers and standards
│   └── [slug]/              Published dossier
├── archive/                 Paginated chronological publication archive
│   └── [page]/              Later archive pages
├── signals/                 Emerging signal index and detail pages
│   └── [slug]/
├── tags/
│   └── [tag]/               Published content by tag
├── newsletter/              Status only; no subscription collection
├── about/
├── methodology/             Draft; stakeholder approval required
├── editorial-policy/        Draft; stakeholder approval required
├── corrections/             Draft; stakeholder approval required
├── contact/
├── privacy/                 Draft; stakeholder approval required
├── terms/                   Draft; stakeholder approval required
└── disclaimer/              Draft; stakeholder approval required
```

The route inventory, indexability, and legacy URLs are recorded in `ROUTE_INVENTORY.md`.

## Initial categories

| Category                         | Stable slug                      |
| -------------------------------- | -------------------------------- |
| Geopolitics & Strategy           | `geopolitics-strategy`           |
| Global Economy & Trade           | `global-economy-trade`           |
| Technology & Strategic Resources | `technology-strategic-resources` |
| India & South Asia               | `india-south-asia`               |

Category definitions live in `src/lib/categories.ts` and are reused by the content schema, pages, navigation, and footer.

## Existing URLs

- `/`
- `/briefs/supply-chain-fragmentation.md` — retained as a withdrawal notice because the sample article had no documented evidence.
- `/vault`
- `/about`
- `/data/metrics.json`

No URL normalization or redirects were introduced. See `ROUTE_INVENTORY.md` for details.

## Navigation and discovery

- Shared desktop and keyboard-operable mobile navigation links Briefing, Intelligence, Categories, Vault, Research, and About.
- Category routes are linked from the footer and category directory.
- Breadcrumbs appear on interior pages and emit `BreadcrumbList` JSON-LD.
- Draft policy pages remain accessible by direct route for stakeholder review but are `noindex` and omitted from the sitemap.
- Intelligence detail routes are generated only for published content. The listing and archive show explicit empty states until verified material is available.
- All five content types use the same schema and publication gate; each type has a stable route namespace. Tag, category, and related-content discovery uses only eligible published entries.

## Phase 2 dependencies

Phase 6 audience-growth surfaces are local-only and disabled where they require external services. Static search and RSS are active; newsletter collection, analytics, feedback submission, and Search Console verification remain pending provider, privacy, consent, and ownership approval.

## Publishing principles

- Do not present illustrative or unverified material as intelligence.
- Exclude draft and withdrawn entries from public listings and sitemap.
- Public content requires editorial approval metadata, source references, findings, and explicit limitations.
- Astro derives the public slug from the content file; filename/frontmatter slugs should be treated as stable URLs.
- Preserve existing public URLs unless an explicit redirect plan is approved.
