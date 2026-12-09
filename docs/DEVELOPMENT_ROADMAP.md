# Development Roadmap

## Phase 0 — discovery and audit

Status: documented; stakeholder review remains required.

## Phase 1 — trust and discoverability foundation

Status: technical foundation implemented. The latest known GitHub Actions run failed because generated Astro types were missing before typecheck. CI now runs `astro sync` first; this change has not yet been pushed for remote confirmation.

## Phase 2 — audience growth (intentionally deferred)

No Phase 2 work is active. Search, newsletter consent/provider, analytics, editorial dashboards, and audience-growth design decisions remain deferred.

## Phase 3 — public website and information architecture

Status: implementation and local validation complete; awaiting stakeholder approval.

- Public route architecture, responsive navigation, shared components, and empty states.
- SEO and sitemap, with draft legal/editorial pages excluded from indexing.
- Existing URLs preserved, including a noindex withdrawal notice for the unverified sample article.
- Astro, Tailwind, and the current visual identity retained temporarily.

## Phase 4 — publishing workflow

Status: implementation and local validation complete in the current uncommitted worktree, authorized by the Phase 4 request. Phase 2 remains deferred.

- Astro content collections and validated metadata for five editorial content types.
- Approval-gated publication listings, detail routes, archive, category/tag filters, and sitemap generation.
- Shared article template with findings, citations, limitations, TOC, revision history, related content, and sharing.
- File-based workflow and citation standards documented; no CMS, database, access controls, or publishing dashboard.
- The legacy sample remains withdrawn at its existing noindex URL.
- No commit or push without explicit approval. Phase 5 has not started.

## Phase 5 — live data and monitoring

Status: implemented locally; validation and stakeholder review remain required. No commit or push has been performed.

- Approved Treasury and World Bank adapters with static JSON snapshots, source registry, validation gates, freshness states, historical charts, and CSV downloads where permitted.
- FAO Food Price Index and Baltic Dry Index remain unavailable pending licensing and redistribution approval.
- Scheduled refresh generates reviewed artifacts and preserves the last known good snapshot; it does not commit or push automatically.

See `DATA_ARCHITECTURE.md`, `DATA_INGESTION_GUIDE.md`, `DATA_SOURCE_REGISTRY.md`, and `PHASE_5_COMPLETION_REPORT.md`.

## Phase 6 — newsletter subscriptions

Status: not started. Requires an approved provider, consent model, privacy review, unsubscribe process, and editorial ownership.

## Later opportunities

Paid dossiers, memberships, advertising, corporate workflows, and other commercial features require separate product, legal, operational, and security approval. No commercial controls are active.

## Approval gate

Stakeholder approval is still required for draft legal/editorial policies, editorial ownership, and production source standards. These are publication prerequisites, not blockers to the requested Phase 4 implementation. Do not commit or push Phase 4 changes without explicit approval.
