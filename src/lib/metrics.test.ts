import { describe, expect, it } from 'vitest';
import metrics from '../../public/data/metrics.json';
import { parseMetrics } from './metrics';

describe('metrics data', () => {
  it('matches the validated indicator schema', () => {
    const parsed = parseMetrics(metrics);

    expect(parsed).toHaveLength(3);
    expect(parsed.every((metric) => metric.source.startsWith('Sample /'))).toBe(true);
  });
});
