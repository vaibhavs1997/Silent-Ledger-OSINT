# Audience Growth Strategy

Phase 6 adds discoverability and audience-readiness surfaces while keeping external collection disabled until stakeholder approval.

## Current capabilities

- Privacy-preserving static search over `getPublishedContent()` only, with category and content-type filters.
- RSS distribution at `/rss.xml`, generated only from approved published entries.
- Newsletter preview for The Silent Dispatch, with disabled submission and explicit provider/consent status.
- Reader-feedback placeholder with no unmonitored collection channel.
- Local analytics consent preference controls; no Google Analytics script is loaded.
- Optional Google Search Console verification through `PUBLIC_GOOGLE_SITE_VERIFICATION`.

## KPI definitions

After approval and instrumentation, measure search usage and zero-result rate, article engagement, newsletter opt-in conversion and unsubscribe rate, RSS discovery, and permitted dataset-download clicks. Do not collect personal identifiers in product analytics.

## Pending decisions

Stakeholders must approve the email provider, double-opt-in wording, retention/deletion policy, privacy notice, unsubscribe process, analytics consent jurisdiction model, GA4 measurement ID, Search Console verification value, feedback ownership, and KPI reporting owner.

No subscriber data, analytics events, credentials, payments, advertising, memberships, or unapproved research are enabled by this phase.
