import rawDataVault from '../../public/data/data-vault.json';
import { getDataSource } from './data-registry';
import {
  parseDataVault,
  type Indicator,
  type IndicatorCategory,
  type Observation,
} from './data-schema';

export const dataVault = parseDataVault(rawDataVault);

export function getIndicators(category?: IndicatorCategory): Indicator[] {
  return dataVault.indicators.filter((indicator) => !category || indicator.category === category);
}

export function getIndicatorBySlug(slug: string): Indicator | undefined {
  return dataVault.indicators.find((indicator) => indicator.slug === slug);
}

export function getLatestObservation(indicator: Indicator): Observation | undefined {
  return indicator.observations.at(-1);
}

export function getIndicatorSource(indicator: Indicator) {
  return getDataSource(indicator.sourceId);
}

export function isStale(indicator: Indicator, now = new Date()): boolean {
  const latest = getLatestObservation(indicator);
  if (!latest || indicator.status !== 'available') return true;
  const periodDate = new Date(`${latest.period}T00:00:00Z`);
  const ageDays = (now.getTime() - periodDate.getTime()) / 86_400_000;
  return ageDays > indicator.staleAfterDays;
}

export function formatIndicatorValue(value: number, unit: string): string {
  return new Intl.NumberFormat('en-US', {
    maximumFractionDigits: unit === '%' ? 2 : 1,
  }).format(value);
}

export function calculatePercentageChange(indicator: Indicator): number | undefined {
  const latest = getLatestObservation(indicator);
  const previous = indicator.observations.at(-2);
  if (!latest || !previous || previous.value === 0) return undefined;
  return ((latest.value - previous.value) / Math.abs(previous.value)) * 100;
}
