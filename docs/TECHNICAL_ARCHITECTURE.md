# Technical Architecture

## Current implementation

- Astro static-site generation with Tailwind CSS; existing dark editorial identity retained.
- Astro Markdown content collections with Zod schemas for briefs, analysis, dossiers, data insights, and emerging signals. Categories are sourced from `src/lib/categories.ts`; entries carry status, workflow, approval, source, confidence, revision, and access metadata.
- A single publication gate requires published status, completed publication/corrections stage, source references, explicit approval, free access, and any required sponsorship disclosure. Only eligible content generates public routes and listings.
- Content-specific detail routes, tag filtering, category filtering, related content, and a paginated archive use Astro's generated content slug. Draft and withdrawn entries do not generate article pages; the withdrawn legacy sample URL remains a noindex notice.
- Article bodies use Markdown with responsive table overflow and support for authored image/figure charts; no charting package or live data visualization is configured.
- Static JSON remains the source for the Data Vault snapshot. Approved Treasury and World Bank adapters refresh candidate data through a scheduled, reviewed workflow; the site does not claim real-time data.
- Shared layout, navigation, breadcrumbs, semantic page sections, card components, and empty states are implemented in Astro components.
- Canonical, description, Open Graph, Twitter, robots, breadcrumb JSON-LD, and sitemap behavior are handled at build time.
- `PUBLIC_SITE_URL` is used for canonical/sitemap origins. The local default must be replaced with the canonical production origin before deployment.
- CI runs `npx astro sync` before typecheck so Astro-generated declarations exist in a clean checkout.

## Boundaries

There is no authentication, database, payment service, CMS, publishing dashboard, active analytics provider, or newsletter provider. Static search and RSS are generated from approved published content; publishing remains a reviewed file-based process with no interactive editorial workflow or content API.

## Styling and component boundaries

Tailwind's existing `charcoal`, `surface`, `border`, `ink`, `muted`, and `amber` tokens preserve the current identity. Components accept content through props and expose semantic markup for later design-system changes. The visual identity is temporary; a replacement design system has not been selected or approved.

## Indexing and content safety

- Draft and withdrawn content is not included in public listings, detail routes, or the generated sitemap. No feed endpoint is configured.
- The Phase 4 draft fixture is stored only to test exclusion; it is not publicly routed.
- The legacy sample article remains at its existing URL as a noindex withdrawal notice.
- Methodology, editorial, corrections, privacy, terms, and disclaimer pages are draft review copies. They carry `noindex` and are filtered from the sitemap pending stakeholder approval.
- Homepage indicators are verified source snapshots with retrieval dates and links to detail pages. Unavailable and stale states remain explicit.

## Phase boundaries

- **Phase 2:** approved design system with persistent themes, accessible controls, and visual regression coverage.
- **Phase 3:** public website and information architecture implemented.
- **Phase 4:** file-based publishing system implemented locally; validation and stakeholder decisions are documented in the Phase 4 completion report.
- **Phase 5:** local Data Vault integration implemented; source licensing, review, and promotion remain governed by the Phase 5 completion report.
- **Phase 6:** local-only audience-growth surfaces; search and RSS are active, while newsletter, GA4, feedback, and Search Console integrations remain disabled pending approval.

Do not publish a changed snapshot or begin Phase 6 without explicit stakeholder approval.

## Validation notes

TypeScript strict check, `astro check`, ESLint, supported-format Prettier, Vitest, Playwright, dependency inventory, and production build are locally available. See the Phase 4 completion report for the current run.
