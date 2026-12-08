import { z } from 'zod';

export const metricSchema = z.object({
  label: z.string().min(1),
  value: z.union([z.string(), z.number()]),
  unit: z.string().optional(),
  source: z.string().min(1),
});

export const metricsSchema = z.array(metricSchema).min(1);

export type Metric = z.infer<typeof metricSchema>;

export function parseMetrics(input: unknown): Metric[] {
  return metricsSchema.parse(input);
}
