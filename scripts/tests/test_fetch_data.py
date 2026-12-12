import json
import tempfile
import unittest
from dataclasses import replace
from pathlib import Path
from unittest.mock import patch

from scripts import fetch_data
from scripts.fetch_data import Adapter, validate_observations


class FetchDataTests(unittest.TestCase):
    def setUp(self):
        self.adapter = Adapter('fixture', 'fixture-source', lambda: [], '%', 'monthly', 30)

    def test_valid_observations_are_accepted(self):
        validate_observations(
            self.adapter,
            [{'period': '2024-01', 'value': 2.0}, {'period': '2024-02', 'value': 2.5}],
        )

    def test_duplicate_periods_are_rejected(self):
        with self.assertRaisesRegex(ValueError, 'duplicate'):
            validate_observations(
                self.adapter,
                [{'period': '2024-01', 'value': 2.0}, {'period': '2024-01', 'value': 2.5}],
            )

    def test_out_of_range_values_are_rejected(self):
        with self.assertRaisesRegex(ValueError, 'outside'):
            validate_observations(self.adapter, [{'period': '2024-01', 'value': 101.0}])

    def test_invalid_source_observations_are_rejected(self):
        treasury, world_bank = fetch_data.ADAPTERS
        for adapter, period, value in [
            (treasury, '2024-02-29', float('nan')),
            (treasury, '2024-02-29', True),
            (treasury, '2024-02-29', -1),
            (treasury, '2025-02-29', 2),
            (world_bank, '2025-01', 2),
        ]:
            with self.subTest(period=period, value=value), self.assertRaises(ValueError):
                validate_observations(adapter, [{'period': period, 'value': value}])

    def test_adapters_reject_boolean_percentages_before_conversion(self):
        for adapter, payload in [
            (fetch_data.treasury_adapter, {'data': [{'record_date': '2026-11-30', 'avg_interest_rate_amt': False}]}),
            (fetch_data.world_bank_adapter, [{}, [{'date': '2025', 'value': True}]]),
        ]:
            with self.subTest(adapter=adapter.__name__), patch.object(fetch_data, 'request_json', return_value=payload):
                with self.assertRaisesRegex(ValueError, 'numeric source percentage'):
                    adapter()

    def test_failed_refresh_preserves_snapshot_and_healthy_retry_replaces_it(self):
        treasury, world_bank = fetch_data.ADAPTERS
        monthly = replace(treasury, fetch=lambda: [{'period': '2024-02-29', 'value': 3}])
        annual = replace(world_bank, fetch=lambda: [{'period': '2024', 'value': -1}])
        invalid = replace(annual, fetch=lambda: [{'period': '2024', 'value': float('nan')}])
        with tempfile.TemporaryDirectory() as directory:
            output = Path(directory) / 'snapshot.json'
            report = Path(directory) / 'report.json'
            previous = fetch_data.OUTPUT.read_bytes()
            output.write_bytes(previous)
            with patch.object(fetch_data, 'OUTPUT', output), patch.object(fetch_data, 'REPORT', report):
                with patch.object(fetch_data, 'ADAPTERS', (monthly, invalid)):
                    self.assertEqual(fetch_data.main(), 1)
                self.assertEqual(output.read_bytes(), previous)
                self.assertEqual(json.loads(report.read_text())['status'], 'failed')
                with patch.object(fetch_data, 'ADAPTERS', (monthly, annual)):
                    self.assertEqual(fetch_data.main(), 0)
                self.assertEqual(json.loads(report.read_text())['status'], 'success')
                self.assertEqual(json.loads(output.read_text())['indicators'][1]['observations'][0]['value'], -1)


if __name__ == '__main__':
    unittest.main()
