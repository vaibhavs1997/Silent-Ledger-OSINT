"""Fetch approved public data into a validated static Data Vault snapshot."""

from __future__ import annotations

import json
import math
import re
import sys
import tempfile
import time
from dataclasses import dataclass
from datetime import UTC, date, datetime
from pathlib import Path
from typing import Any, Callable

import requests

ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / 'public' / 'data' / 'data-vault.json'
REPORT = ROOT / 'scripts' / 'reports' / 'ingestion-report.json'
TIMEOUT_SECONDS = 20
MAX_RETRIES = 3


@dataclass(frozen=True)
class Adapter:
    indicator_id: str
    source_id: str
    fetch: Callable[[], list[dict[str, Any]]]
    unit: str
    frequency: str
    stale_after_days: int
    minimum_value: float = -100


def request_json(url: str, params: dict[str, str]) -> dict[str, Any]:
    last_error: Exception | None = None
    for attempt in range(MAX_RETRIES):
        try:
            response = requests.get(url, params=params, timeout=TIMEOUT_SECONDS)
            if response.status_code == 429 or response.status_code >= 500:
                retry_after = int(response.headers.get('Retry-After', '0'))
                time.sleep(max(retry_after, 2**attempt))
            response.raise_for_status()
            return response.json()
        except (requests.RequestException, ValueError) as error:
            last_error = error
            if attempt < MAX_RETRIES - 1:
                time.sleep(2**attempt)
    raise RuntimeError(f'Request failed after {MAX_RETRIES} attempts: {url}') from last_error


def parse_percentage(value: Any) -> float:
    if type(value) not in (str, int, float):
        raise ValueError('Expected a numeric source percentage')
    return float(value)


def treasury_adapter() -> list[dict[str, Any]]:
    payload = request_json(
        'https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/avg_interest_rates',
        {
            'fields': 'record_date,security_desc,avg_interest_rate_amt',
            'filter': 'security_desc:eq:Total Marketable',
            'sort': '-record_date',
            'page[size]': '100',
        },
    )
    observations = [
        {'period': row['record_date'], 'value': parse_percentage(row['avg_interest_rate_amt'])}
        for row in payload.get('data', [])
        if row.get('record_date') and row.get('avg_interest_rate_amt') not in (None, '')
    ]
    return sorted(observations, key=lambda row: row['period'])


def world_bank_adapter() -> list[dict[str, Any]]:
    payload = request_json(
        'https://api.worldbank.org/v2/country/IND/indicator/FP.CPI.TOTL.ZG',
        {'format': 'json', 'per_page': '100'},
    )
    rows = payload[1] if isinstance(payload, list) and len(payload) > 1 else []
    observations = [
        {'period': row['date'], 'value': parse_percentage(row['value'])}
        for row in rows
        if row.get('date') and row.get('value') is not None
    ]
    return sorted(observations, key=lambda row: row['period'])


ADAPTERS = (
    Adapter('us-treasury-marketable-average-rate', 'us-treasury-fiscal-data', treasury_adapter, '%', 'monthly', 120, minimum_value=0),
    Adapter('india-consumer-price-inflation', 'world-bank-wdi', world_bank_adapter, '%', 'annual', 800),
)


def validate_observations(adapter: Adapter, observations: list[dict[str, Any]]) -> None:
    if not observations:
        raise ValueError(f'{adapter.indicator_id}: no observations returned')
    periods = [row['period'] for row in observations]
    pattern = r'[0-9]{4}' if adapter.frequency == 'annual' else r'[0-9]{4}-[0-9]{2}(?:-[0-9]{2})?'
    for period in periods:
        if not isinstance(period, str) or not re.fullmatch(pattern, period):
            raise ValueError(f'{adapter.indicator_id}: invalid {adapter.frequency} period')
        year, month, day = (period.split('-') + ['01', '01'])[:3]
        date(int(year), int(month), int(day))
    if len(periods) != len({period[:7] for period in periods}):
        raise ValueError(f'{adapter.indicator_id}: duplicate observation periods')
    if periods != sorted(periods):
        raise ValueError(f'{adapter.indicator_id}: observations are not chronological')
    if any(type(row['value']) not in (int, float) or not math.isfinite(row['value']) for row in observations):
        raise ValueError(f'{adapter.indicator_id}: expected a finite numeric observation')
    if any(not adapter.minimum_value <= row['value'] <= 100 for row in observations):
        raise ValueError(f'{adapter.indicator_id}: value outside percentage range')


def build_snapshot(retrieved_at: str) -> dict[str, Any]:
    observations_by_id: dict[str, list[dict[str, Any]]] = {}
    for adapter in ADAPTERS:
        observations = adapter.fetch()
        validate_observations(adapter, observations)
        observations_by_id[adapter.indicator_id] = [
            {**observation, 'retrievedAt': retrieved_at} for observation in observations
        ]

    return {
        'schemaVersion': 1,
        'generatedAt': retrieved_at,
        'indicators': [
            {
                'id': 'us-treasury-marketable-average-rate',
                'slug': 'us-treasury-marketable-average-rate',
                'name': 'U.S. Treasury marketable debt average rate',
                'shortName': 'Treasury marketable average rate',
                'description': 'Average interest rate reported for total marketable U.S. Treasury securities.',
                'category': 'monetary-conditions',
                'unit': '%',
                'frequency': 'monthly',
                'sourceId': 'us-treasury-fiscal-data',
                'status': 'available',
                'observations': observations_by_id['us-treasury-marketable-average-rate'],
                'staleAfterDays': 120,
            },
            {
                'id': 'india-consumer-price-inflation',
                'slug': 'india-consumer-price-inflation',
                'name': 'India consumer price inflation',
                'shortName': 'India CPI inflation',
                'description': 'Annual percentage change in consumer prices for India.',
                'category': 'food-and-agriculture',
                'unit': '%',
                'frequency': 'annual',
                'sourceId': 'world-bank-wdi',
                'status': 'available',
                'observations': observations_by_id['india-consumer-price-inflation'],
                'staleAfterDays': 800,
            },
            {
                'id': 'global-food-price-index',
                'slug': 'global-food-price-index',
                'name': 'Global Food Price Index',
                'shortName': 'Global food price index',
                'description': 'FAO benchmark under licensing review; no observations are displayed until redistribution permission is confirmed.',
                'category': 'food-and-agriculture',
                'unit': 'index points',
                'frequency': 'monthly',
                'sourceId': 'fao-food-price-monitoring',
                'status': 'unavailable',
                'observations': [],
                'staleAfterDays': 90,
                'unavailableReason': 'Dataset-level commercial and redistribution terms have not been approved.',
            },
            {
                'id': 'baltic-dry-index',
                'slug': 'baltic-dry-index',
                'name': 'Baltic Dry Index',
                'shortName': 'Baltic Dry Index',
                'description': 'Baltic Exchange benchmark withheld because public redistribution requires a licence.',
                'category': 'shipping-and-trade',
                'unit': 'index points',
                'frequency': 'daily',
                'sourceId': 'baltic-exchange',
                'status': 'unavailable',
                'observations': [],
                'staleAfterDays': 7,
                'unavailableReason': 'No redistribution licence or permission is available for this project.',
            },
        ],
    }


def write_report(status: str, retrieved_at: str, errors: list[str]) -> None:
    REPORT.parent.mkdir(parents=True, exist_ok=True)
    REPORT.write_text(
        json.dumps(
            {
                'status': status,
                'retrievedAt': retrieved_at,
                'sources': [adapter.source_id for adapter in ADAPTERS],
                'errors': errors,
            },
            indent=2,
        )
        + '\n',
        encoding='utf-8',
    )


def main() -> int:
    retrieved_at = datetime.now(UTC).replace(microsecond=0).isoformat().replace('+00:00', 'Z')
    try:
        snapshot = build_snapshot(retrieved_at)
        with tempfile.NamedTemporaryFile('w', encoding='utf-8', dir=OUTPUT.parent, delete=False) as handle:
            json.dump(snapshot, handle, indent=2, allow_nan=False)
            handle.write('\n')
            temporary_path = Path(handle.name)
        temporary_path.replace(OUTPUT)
        write_report('success', retrieved_at, [])
        print(f"Wrote validated Data Vault snapshot with {len(snapshot['indicators'])} indicators.")
        return 0
    except Exception as error:
        write_report('failed', retrieved_at, [str(error)])
        print(f'Ingestion failed; existing snapshot preserved: {error}', file=sys.stderr)
        return 1


if __name__ == '__main__':
    raise SystemExit(main())
