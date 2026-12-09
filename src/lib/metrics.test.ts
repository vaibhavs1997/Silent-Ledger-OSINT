import { describe, expect, it } from 'vitest';
import metrics from '../../public/data/metrics.json';
import { parseMetrics } from './metrics';

describe('metrics data', () => {
  it('matches the validated indicator schema', () => {
    const parsed = parseMetrics(metrics);

    expect(parsed).toHaveLength(3);
    expect(parsed[0]?.source).toBe('U.S. Treasury Fiscal Data');
    expect(parsed[2]?.value).toBe('Unavailable');
  });
});
