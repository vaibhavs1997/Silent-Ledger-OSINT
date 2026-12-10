import { describe, expect, it } from 'vitest';
import { getIndicators, getIndicatorSource } from './data';
import { kashmirDisputedAreas, worldCountries } from './world-map';

describe('local world map and Data Vault country provenance', () => {
  it('loads Natural Earth countries including USA and India with renderable geometry', () => {
    expect(worldCountries.length).toBeGreaterThan(150);
    for (const code of ['USA', 'IND']) {
      const country = worldCountries.find((item) => item.code === code);
      expect(country?.path).toMatch(/^M/);
      expect(country?.path).not.toMatch(/NaN|Infinity/);
    }
  });

  it('loads the Kashmir-related areas used to complete the India map depiction', () => {
    expect(kashmirDisputedAreas.map(({ name }) => name).sort()).toEqual(
      [
        'Aksai Chin',
        'Azad Kashmir',
        'Demchok',
        'Gilgit-Baltistan',
        'Jammu and Kashmir',
        'Shaksam Valley',
        'Siachen Glacier',
      ].sort(),
    );
    expect(
      kashmirDisputedAreas.every(({ path }) => /^M/.test(path) && !/NaN|Infinity/.test(path)),
    ).toBe(true);
  });

  it('associates only approved snapshot indicators with their source country', () => {
    const associations = getIndicators().flatMap((indicator) =>
      (getIndicatorSource(indicator).countryCodes ?? []).map((code) => ({
        code,
        slug: indicator.slug,
        status: indicator.status,
        observations: indicator.observations.length,
      })),
    );
    expect(associations).toEqual([
      expect.objectContaining({
        code: 'USA',
        slug: 'us-treasury-marketable-average-rate',
        status: 'available',
      }),
      expect.objectContaining({
        code: 'IND',
        slug: 'india-consumer-price-inflation',
        status: 'available',
      }),
    ]);
    expect(associations.every(({ observations }) => observations > 0)).toBe(true);
  });
});
