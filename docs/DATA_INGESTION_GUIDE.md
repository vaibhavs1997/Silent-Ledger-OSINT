# Data Ingestion Guide

## Local refresh

Install the existing Python dependency and run the deterministic adapter tests before fetching:

```text
python -m pip install -r scripts/requirements.txt
python -m unittest discover -s scripts/tests
python scripts/fetch_data.py
```

The script reads only approved public endpoints and writes `public/data/data-vault.json` through a
temporary file followed by an atomic replacement. It writes `scripts/reports/ingestion-report.json`
with status, retrieval time, source IDs, and errors.

## Adapter behavior

Each request uses a 20-second timeout and up to three attempts. HTTP 429 and 5xx responses use
`Retry-After` when present and exponential backoff. JSON parsing, empty responses, ordering,
duplicate periods, numeric values, and configured ranges are validated before output.

The Treasury adapter retains the official monthly `Total Marketable` series. The World Bank adapter
retains non-null annual India CPI inflation observations and sorts them chronologically. Neither
adapter interpolates missing observations.

## Failure and rollback behavior

If any approved adapter fails or validation rejects a record:

1. the current `data-vault.json` is not replaced;
2. the report is marked `failed` with the error;
3. the scheduled job fails visibly;
4. no invalid snapshot is available for promotion.

The workflow uploads the last available snapshot and report as an artifact for 14 days. A human
must review licensing, schema, freshness, and diff results before promoting a changed snapshot.

## Scheduled workflow

`.github/workflows/fetch-data.yml` runs daily at 04:00 UTC and on manual dispatch. It installs
dependencies, runs adapter tests, runs ingestion, and uploads the candidate JSON and report. It does
not commit or push data. That promotion boundary is deliberate and honours the repository rule that
data and code changes require explicit approval.

## Operational limitations

- The public site is static; refreshed data is not real-time.
- A successful fetch does not override source corrections or licensing changes.
- Treasury data is monthly and World Bank CPI data is annual; freshness thresholds are source-aware.
- FAO and Baltic indicators stay unavailable until exact redistribution rights are approved.
- There is no database, queue, alerting service, or external secrets manager.
