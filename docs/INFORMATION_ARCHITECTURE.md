# Information Architecture

## Public route structure

```text
/
├── intelligence/
│   └── [slug]/              Published intelligence detail
├── categories/
│   └── [slug]/              Centralized category listings
├── vault/                   Demonstration indicator records
├── research/                Dossier availability and standards
├── archive/                 Chronological published intelligence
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

| Category | Stable slug |
|---|---|
| Geopolitics & Strategy | `geopolitics-strategy` |
| Global Economy & Trade | `global-economy-trade` |
| Technology & Strategic Resources | `technology-strategic-resources` |
| India & South Asia | `india-south-asia` |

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

## Phase 2 dependencies

Audience-growth features remain deferred. No search, newsletter subscription, consent flow, audience analytics, or live monitoring is active. The future design system and newsletter consent/provider decisions remain unapproved.

## Publishing principles

- Do not present illustrative or unverified material as intelligence.
- Exclude draft and withdrawn entries from public listings and sitemap.
- Preserve existing public URLs unless an explicit redirect plan is approved.
