# Data Source Registry

## Current observed data

`public/data/metrics.json` contains three entries:

| Indicator | Current label | Audit status |
|---|---|---|
| Global Food Price Index | `Sample / FAO` | Placeholder; no retrieval timestamp or source URL |
| Baltic Dry Index | `Sample / Baltic Exchange` | Placeholder; no retrieval timestamp or source URL |
| US 10Y Treasury Yield | `Sample / Treasury` | Placeholder; no retrieval timestamp or source URL |

These values must not be marketed as live, verified intelligence.

## Required registry fields

Every production source should record:

- Stable source identifier.
- Publisher and source URL.
- Indicator definition and unit.
- Retrieval timestamp and timezone.
- Update cadence and expected freshness.
- License and permitted use.
- Transformation and normalization method.
- Validation rules and quality status.
- Owner and failure escalation path.

## Candidate source categories for later review

Candidate categories are not approvals or commitments: official statistical agencies, central banks, customs/trade authorities, multilateral institutions, port and shipping authorities, company filings, legislative records, and reputable research institutions. Each source requires licensing, reliability, update, and reproducibility review before integration.

## Data quality gates

Reject or quarantine records when schema validation, freshness, unit, range, duplicate, provenance, or license checks fail. Preserve the last known good record separately from failed ingestion output.
