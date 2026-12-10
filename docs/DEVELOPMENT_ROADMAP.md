# Development Roadmap

## Current reconciliation

Phases 0–5 are completed and documented. Phase 2 is the approved design-system implementation, not audience growth. Phase 6.1 is complete, merged, and production-validated. Phase 6.2 preparation and post-merge technical validation are complete. Stakeholder decisions were recorded on 10 December 2026; publication remains gated, Search Console Domain property activation is reported complete, and sitemap processing and actual indexing remain pending. Other integrations remain inactive. Phase 7 has not started.

## Phase 0 — discovery and audit

Status: documented; stakeholder review remains required.

## Phase 1 — trust and discoverability foundation

Status: implemented and covered by the current remote quality workflow. CI runs `astro sync` before typecheck.

## Phase 2 — brand identity and design system

Status: implementation and remote validation complete. The approved design system, semantic tokens, persistent themes, responsive editorial layouts, accessible controls, and visual regression coverage are committed. Audience-growth capabilities are tracked under Phase 6.

## Phase 3 — public website and information architecture

Status: implementation and remote validation complete; stakeholder publishing approvals remain required for content and policy changes.

- Public route architecture, responsive navigation, shared components, and empty states.
- SEO and sitemap, with draft legal/editorial pages excluded from indexing.
- Existing URLs preserved, including a noindex withdrawal notice for the unverified sample article.
- Astro and Tailwind retained; the approved Phase 2 design system is active.

## Phase 4 — publishing workflow

Status: implementation and remote validation complete; publishing safeguards remain active.

- Astro content collections and validated metadata for five editorial content types.
- Approval-gated publication listings, detail routes, archive, category/tag filters, and sitemap generation.
- Shared article template with findings, citations, limitations, TOC, revision history, related content, and sharing.
- File-based workflow and citation standards documented; no CMS, database, access controls, or publishing dashboard.
- The legacy sample remains withdrawn at its existing noindex URL.
- Phase 4 changes are committed and pushed; Phase 5 data safeguards remain active.

## Phase 5 — live data and monitoring

Status: implementation and remote validation complete; source licensing restrictions and last-known-good preservation remain active.

- Approved Treasury and World Bank adapters with static JSON snapshots, source registry, validation gates, freshness states, historical charts, and CSV downloads where permitted.
- FAO Food Price Index and Baltic Dry Index remain unavailable pending licensing and redistribution approval.
- Scheduled refresh generates reviewed artifacts and preserves the last known good snapshot; it does not commit or push automatically.

See `DATA_ARCHITECTURE.md`, `DATA_INGESTION_GUIDE.md`, `DATA_SOURCE_REGISTRY.md`, and `PHASE_5_COMPLETION_REPORT.md`.

## Phase 6 — audience growth

Status: Phase 6.1 complete; Phase 6.2 preparation and technical validation complete, with partial stakeholder decisions recorded and release gates retained.

### Phase 6.1 — production SEO, typography, and visual stabilization

Status: complete and production-validated. PR #2 was merged into `main` as `781d248`; Ubuntu CI passed in [run 48338002794](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48338002794), and Vercel production deployment completed. Two approved toolbar-contaminated visual baselines were replaced; 38 others and the 1% threshold were preserved. Canonical/Open Graph metadata, BreadcrumbList JSON-LD, sitemap/RSS, and all four self-hosted font assets were verified in production.

### Phase 6.2 — content and integration activation readiness

Preparation and post-merge technical validation are complete. [PR #3](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/pull/3) merged as `499516e`; [main CI run 48364978287](https://github.com/vaibhavs1997/Silent-Ledger-OSINT/actions/runs/48364978287) passed, the production site and draft exclusions were smoke-tested, and both npm audits report zero vulnerabilities. Five articles and all proposed policies remain drafts. CBAM remains on qualified-counsel hold. Provider credentials, analytics, subscriber collection, feedback submission, advertising, and payments remain inactive pending separate stakeholder approval. See `PHASE_6_2_COMPLETION_REPORT.md` for validation evidence and open gates.

On 10 December 2026, editorial standards were approved; corrections and sponsorship/conflicts were conditionally approved pending responsibility and contact assignments. Each of the four revised articles was individually conditionally approved, subject to final source verification and separate release authorization. The publication calendar was approved for planning only. Brevo provider selection was approved, while implementation and activation remain unauthorized. The stakeholder reports that Search Console Domain ownership was verified through DNS, the sitemap was submitted successfully, the sitemap live URL test passed, crawl was allowed, page fetch succeeded, and homepage indexing was requested. Sitemap processing and actual indexing remain pending. The stakeholder also reports completed GA4 account, property, production web stream (`G-3ZF4N5LTDQ`), and Search Console linking. GA4 preparation PR #4 merged after CI passed; the default-off integration has not activated tracking. Main CI and production deployment passed. Direct production HTML had no GA tag or measurement ID and response headers had no cookies; live browser network/storage and Vercel environment settings were not inspected. The editorial owner appointment was deferred; no official contact email is configured. Privacy, terms, and CBAM retain legal holds. All articles and policies stay in draft, and Phase 7 has not started.

See `AUDIENCE_GROWTH_STRATEGY.md`, `ANALYTICS_GUIDE.md`, `NEWSLETTER_INTEGRATION_GUIDE.md`, and `PHASE_6_COMPLETION_REPORT.md`.

## Later opportunities

Paid dossiers, memberships, advertising, corporate workflows, and other commercial features require separate product, legal, operational, and security approval. No commercial controls are active.

## Approval gate

The recorded text and article decisions do not authorize publication. Complete final source verification and obtain separate article release authorizations; assign responsible owners and a monitored contact; resolve privacy, terms, and CBAM legal holds. Search Console is the only integration activated in this round by stakeholder report; review sitemap processing and actual indexing when available. GA4 account setup and linking are complete by stakeholder report, but visitor tracking is off pending the [GA4 readiness gates](./phase-6-2/GA4_ACTIVATION_READINESS.md) and a separate activation decision. Brevo implementation/activation, GA4 visitor tracking, advertising, and payments remain unauthorized. Do not start Phase 7.
