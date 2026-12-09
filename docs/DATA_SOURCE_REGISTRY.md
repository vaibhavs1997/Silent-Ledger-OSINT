# Data Source Registry

## Current observed data

`public/data/data-vault.json` contains four catalogued indicators. Two have validated static
observations from approved sources; two remain explicitly unavailable because redistribution
permissions are not approved.

| Indicator | Source | Status | License / redistribution decision |
|---|---|---|---|
| U.S. Treasury marketable debt average rate | U.S. Treasury Fiscal Data | Available | Open data; Treasury states that data may be copied, adapted, redistributed, and used commercially. |
| India consumer price inflation | World Bank WDI | Available | CC BY 4.0; attribution and change notice required. |
| Global Food Price Index | FAO FPMA | Unavailable | CC BY 4.0 with additional terms; dataset-level commercial and third-party review remains open. |
| Baltic Dry Index | Baltic Exchange | Unavailable | Subscription/licence and redistribution permission required; not integrated. |

Available values are periodically refreshed snapshots, not real-time data. No missing values are
interpolated, and unavailable indicators do not expose observations or CSV downloads.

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

## Approved source decisions

### U.S. Treasury Fiscal Data

- Dataset: [Average Interest Rates on U.S. Treasury Securities](https://fiscaldata.treasury.gov/datasets/average-interest-rates-treasury-securities/).
- API: `v2/accounting/od/avg_interest_rates`, filtered to `security_desc=Total Marketable`.
- Unit and cadence: percentage, monthly.
- Permission: Treasury Fiscal Data says its data is free to copy, adapt, redistribute, and use for commercial or non-commercial purposes.
- Transformation: filter the total marketable series, retain the official record date, parse the percentage as a number, and store the retrieval timestamp.

### World Bank World Development Indicators

- Dataset: [India consumer price inflation](https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG).
- API: `v2/country/IND/indicator/FP.CPI.TOTL.ZG`.
- Unit and cadence: annual percentage change.
- Permission: World Bank open datasets default to CC BY 4.0 unless dataset metadata says otherwise; attribution and change notice are retained in this registry and the Vault.
- Transformation: retain non-null India observations in chronological order; no interpolation or imputation.

## Not approved for ingestion

FAO's statistical database terms include CC BY 4.0 but also additional restrictions and third-party
exceptions. The Food Price Index remains catalogued but unavailable until the exact dataset metadata
and intended commercial/redistribution use are approved. Baltic Exchange market data is subject to
licence terms and public redistribution restrictions; no Baltic data is fetched, stored, derived, or
displayed.
