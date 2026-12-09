# Development Roadmap

## Current reconciliation

Phases 0–5 are completed and documented. Phase 2 is the approved design-system implementation, not audience growth. Phase 6 audience-growth work is currently local-only and disabled by default pending provider, privacy, consent, and editorial approvals. Phase 7 has not started.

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

Status: implemented locally with external integrations disabled; stakeholder review required. Search, RSS, consent controls, newsletter preview, reader-feedback state, and documentation are present. Provider credentials, analytics, subscriber collection, feedback submission, and measurement remain disabled.

See `AUDIENCE_GROWTH_STRATEGY.md`, `ANALYTICS_GUIDE.md`, `NEWSLETTER_INTEGRATION_GUIDE.md`, and `PHASE_6_COMPLETION_REPORT.md`.

## Later opportunities

Paid dossiers, memberships, advertising, corporate workflows, and other commercial features require separate product, legal, operational, and security approval. No commercial controls are active.

## Approval gate

Stakeholder approval is required for draft legal/editorial policies, editorial ownership, production source standards, newsletter provider and consent, analytics, and feedback ownership. Do not commit or push Phase 6 changes without explicit approval. Do not start Phase 7.
