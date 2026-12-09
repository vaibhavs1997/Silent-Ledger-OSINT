# Phase 5 Data Architecture

## Purpose and boundary

The Data Vault is a static Astro data product backed by validated JSON. It is refreshed by a
scheduled, read-only GitHub Actions workflow and promoted only after validation and review. It is
not a real-time feed, database, or promise of continuous availability.

Phase 2 remains deferred. No credentials, paid API, database, live polling, intelligence article,
or Phase 6 subscription work is included.

## Data flow

```text
approved official API
        |
independent Python adapter
        |
retry / timeout / rate-limit handling
        |
schema + unit + date + duplicate + range + license checks
        |
atomic temporary snapshot write
        |
public/data/data-vault.json -> Astro pages, charts, CSV links
```

An adapter failure writes a failed ingestion report and leaves the last known good snapshot in
place. The scheduled workflow uploads the candidate snapshot and report as artifacts; production
promotion is a separate reviewed action.

## Schemas

`src/lib/data-schema.ts` validates:

- indicator identity, slug, category, unit, frequency, source ID, and availability state;
- observation period, finite numeric value, and retrieval timestamp;
- unique indicators, chronological observations, and duplicate-period rejection;
- explicit reasons for unavailable indicators;
- percentage ranges and non-negative index/rate values.

The snapshot contains `schemaVersion`, `generatedAt`, and an array of indicators. Each observation
retains both the source period and the retrieval timestamp. No observation is interpolated or
filled when the source returns no value.

## Source registry

`src/lib/data-registry.ts` is the runtime registry. `docs/DATA_SOURCE_REGISTRY.md` is the review
record for source ownership, endpoint, licensing, transformation, cadence, validation, and failure
escalation. An indicator must point to a registered approved source to be displayed as available.

Approved integrations are U.S. Treasury Fiscal Data and World Bank WDI. FAO Food Price Monitoring
and Baltic Exchange are catalogued as unavailable until permissions are documented.

## Public presentation

The `/vault` catalog supports category links and explicit available, stale, and unavailable states.
`/vault/[slug]` provides the latest observation, period selection, historical chart, observation
table, percentage change when meaningful, source metadata, methodology, retrieval timestamps, and
CSV download for available indicators. The homepage shows verified snapshots and links to detail
pages while stating that values are periodically refreshed, not real-time.
