import { z } from 'zod';

export const indicatorCategorySchema = z.enum([
  'monetary-conditions',
  'food-and-agriculture',
  'shipping-and-trade',
]);

export const indicatorFrequencySchema = z.enum(['daily', 'monthly', 'annual']);

export const observationSchema = z.object({
  period: z.string().regex(/^\d{4}(?:-\d{2}-\d{2}|-\d{2})?$/, 'Invalid observation period.'),
  value: z.number().finite(),
  retrievedAt: z.coerce.date(),
});

export const indicatorSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: z.string().min(1),
  shortName: z.string().min(1),
  description: z.string().min(1),
  category: indicatorCategorySchema,
  unit: z.string().min(1),
  frequency: indicatorFrequencySchema,
  sourceId: z.string().regex(/^[a-z0-9-]+$/),
  status: z.enum(['available', 'unavailable']),
  observations: z.array(observationSchema),
  staleAfterDays: z.number().int().positive(),
  unavailableReason: z.string().min(1).optional(),
});

export const dataVaultSchema = z.object({
  schemaVersion: z.literal(1),
  generatedAt: z.coerce.date(),
  indicators: z.array(indicatorSchema).min(1),
});

export type Observation = z.infer<typeof observationSchema>;
export type Indicator = z.infer<typeof indicatorSchema>;
export type IndicatorCategory = z.infer<typeof indicatorCategorySchema>;
export type DataVault = z.infer<typeof dataVaultSchema>;

export function parseDataVault(input: unknown): DataVault {
  const vault = dataVaultSchema.parse(input);
  const ids = new Set<string>();
  const slugs = new Set<string>();

  for (const indicator of vault.indicators) {
    if (ids.has(indicator.id) || slugs.has(indicator.slug)) {
      throw new Error(`Indicator IDs and slugs must be unique: ${indicator.id}`);
    }
    ids.add(indicator.id);
    slugs.add(indicator.slug);

    if (indicator.status === 'available' && indicator.observations.length === 0) {
      throw new Error(`Available indicator has no observations: ${indicator.id}`);
    }
    if (indicator.status === 'unavailable' && !indicator.unavailableReason) {
      throw new Error(`Unavailable indicator needs a reason: ${indicator.id}`);
    }

    const periods = indicator.observations.map(({ period }) => period);
    if (new Set(periods).size !== periods.length) {
      throw new Error(`Duplicate observation period: ${indicator.id}`);
    }
    if (periods.some((period, index) => index > 0 && period <= periods[index - 1]!)) {
      throw new Error(`Observations must be chronological: ${indicator.id}`);
    }
  }

  return vault;
}

export function validateNumericRange(indicator: Pick<Indicator, 'unit' | 'observations'>): boolean {
  if (indicator.unit === '%') {
    return indicator.observations.every(({ value }) => value >= -100 && value <= 100);
  }
  return indicator.observations.every(({ value }) => value >= 0);
}
