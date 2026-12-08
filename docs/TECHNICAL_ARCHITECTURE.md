# Technical Architecture

## Current architecture

Astro static site generation renders pages from Markdown content collections and local JSON. Tailwind provides utility styling. A scheduled GitHub Actions workflow currently invokes a Python stub. No database, authentication, payment system, server API, CMS, search index, analytics, or deployment adapter is configured.

## Recommended evolution

### Stage 1: trustworthy static foundation

- Keep Astro static generation and the current Tailwind design system.
- Expand the content schema with citations, geography, topic, update date, source status, and visibility.
- Generate archive, topic, region, RSS, sitemap, canonical, and social metadata at build time.
- Replace duplicated vault values with one validated data registry.
- Add CI for dependency installation, content validation, build, link checks, and accessibility smoke tests.

### Stage 2: controlled dynamic capabilities

- Add a search index appropriate to content scale.
- Add newsletter integration only after consent, privacy, and unsubscribe requirements are approved.
- Add an identity and entitlement layer only when a paid product is approved.
- Keep paid content rules separate from editorial content data.

### Stage 3: commercial intelligence platform

- Add licensed data ingestion with lineage and validation.
- Add monitoring jobs and alert delivery with idempotency and retry handling.
- Add corporate workspaces and secure report delivery only after legal and operational controls exist.

## Proposed content model

`Brief`: identity, title, slug, thesis, summary, body, topics, regions, publication/update dates, status, visibility, citations, related briefs, correction state.

`Source`: publisher, source type, URL or document reference, access date, license, reliability note, and citation label.

`Indicator`: definition, value, unit, timestamp, source, methodology, cadence, license, quality status, and historical observations.

## Architectural constraints

- Do not introduce a database, auth, or payments in Phase 0.
- Preserve static output where it reduces operational risk.
- Treat external data as untrusted until schema, range, freshness, and provenance checks pass.
- Keep secret values in deployment-managed environment variables, never in content or public assets.

## Phase 1 foundation

- TypeScript strict mode is enabled through `tsconfig.json`.
- ESLint and Prettier provide repository-wide static quality checks.
- Vitest validates pure data/schema behavior; Playwright validates public-route smoke behavior.
- Astro sitemap integration, canonical metadata, Open Graph/Twitter metadata, `robots.txt`, and a custom 404 are present.
- `PUBLIC_SITE_URL` is validated at runtime/build time with Zod and defaults to the local development URL.
- CI runs dependency installation, type checking, linting, formatting, unit tests, browser tests, and the production build.
- Deployment and rollback procedure is documented in `DEPLOYMENT_AND_ROLLBACK.md`.
