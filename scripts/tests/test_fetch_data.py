import unittest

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


if __name__ == '__main__':
    unittest.main()
