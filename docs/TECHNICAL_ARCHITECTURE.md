# Technical Architecture

## Current implementation

- Astro static-site generation with Tailwind CSS; existing dark editorial identity retained.
- Markdown content collection with Zod validation. Categories are sourced from `src/lib/categories.ts`; content statuses distinguish `draft`, `published`, and `withdrawn`.
- Published content generates intelligence detail pages. Drafts are excluded; the withdrawn legacy sample URL is retained with a noindex notice and excluded from the sitemap.
- Static JSON remains the source for Data Vault demonstration fixtures. No live data integration is configured.
- Shared layout, navigation, breadcrumbs, semantic page sections, card components, and empty states are implemented in Astro components.
- Canonical, description, Open Graph, Twitter, robots, breadcrumb JSON-LD, and sitemap behavior are handled at build time.
- `PUBLIC_SITE_URL` is used for canonical/sitemap origins. The local default must be replaced with the canonical production origin before deployment.
- CI runs `npx astro sync` before typecheck so Astro-generated declarations exist in a clean checkout.

## Boundaries

There is no authentication, database, payment service, CMS, full publishing workflow, live data integration, analytics, search, newsletter collection, or deployment adapter. These are not Phase 3 deliverables.

## Styling and component boundaries

Tailwind's existing `charcoal`, `surface`, `border`, `ink`, `muted`, and `amber` tokens preserve the current identity. Components accept content through props and expose semantic markup for later design-system changes. The visual identity is temporary; a replacement design system has not been selected or approved.

## Indexing and content safety

- Draft and withdrawn content is not included in intelligence listings.
- The legacy sample article remains at its existing URL as a noindex withdrawal notice.
- Methodology, editorial, corrections, privacy, terms, and disclaimer pages are draft review copies. They carry `noindex` and are filtered from the sitemap pending stakeholder approval.
- Demonstration metrics remain explicitly labelled as sample values and are not presented on the homepage as verified indicators.

## Phase boundaries

- **Phase 2:** intentionally deferred; no search, newsletter workflow, analytics, or consent flow.
- **Phase 3:** public website and information architecture implemented; awaiting stakeholder approval.
- **Phase 4:** full publishing workflow not started.
- **Phase 5:** live data integrations and signal monitoring not started.
- **Phase 6:** newsletter subscriptions not started.

Do not begin Phase 4 without explicit stakeholder approval.

## Validation notes

TypeScript strict check, ESLint, supported-format Prettier, Vitest, Playwright, dependency inventory, and production build are locally available. `astro check` is blocked in this Windows environment by the Astro language-server transformer error `convertToTsx is not a function`; see the Phase 3 completion report.
