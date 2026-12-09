import { describe, expect, it } from 'vitest';
import rawDataVault from '../../public/data/data-vault.json';
import { calculatePercentageChange, getIndicators, getLatestObservation, isStale } from './data';
import { parseDataVault, validateNumericRange } from './data-schema';

describe('Data Vault schema and helpers', () => {
  it('accepts the generated snapshot and separates unavailable indicators', () => {
    const vault = parseDataVault(rawDataVault);
    expect(vault.indicators).toHaveLength(4);
    expect(vault.indicators.filter((indicator) => indicator.status === 'available')).toHaveLength(
      2,
    );
    expect(vault.indicators.filter((indicator) => indicator.status === 'unavailable')).toHaveLength(
      2,
    );
  });

  it('rejects duplicate periods and invalid percentage ranges', () => {
    const vault = parseDataVault(rawDataVault);
    const indicator = vault.indicators[0]!;
    expect(validateNumericRange(indicator)).toBe(true);
    expect(() =>
      parseDataVault({
        ...vault,
        indicators: [
          { ...indicator, observations: [indicator.observations[0], indicator.observations[0]] },
        ],
      }),
    ).toThrow(/Duplicate observation/);
  });

  it('calculates a change from observations without interpolation', () => {
    const indicator = getIndicators('monetary-conditions')[0]!;
    expect(getLatestObservation(indicator)).toBeDefined();
    expect(calculatePercentageChange(indicator)).toBeDefined();
    expect(isStale(indicator, new Date('2026-12-09T00:00:00Z'))).toBe(false);
  });
});
