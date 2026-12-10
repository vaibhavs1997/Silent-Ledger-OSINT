import { z } from 'zod';

export const canonicalProductionUrl = 'https://www.silentledger.co.in';

const envSchema = z
  .object({
    PUBLIC_SITE_URL: z
      .string()
      .url()
      .default(canonicalProductionUrl)
      .refine((value) => !/localhost|127\.0\.0\.1/.test(new URL(value).hostname), {
        message: 'PUBLIC_SITE_URL must not use a localhost origin for public metadata',
      }),
    PUBLIC_GOOGLE_SITE_VERIFICATION: z.string().trim().optional().default(''),
    PUBLIC_GA4_ENABLED: z.enum(['true', 'false']).optional().default('false'),
    PUBLIC_GA4_MEASUREMENT_ID: z.string().trim().optional().default(''),
  })
  .superRefine((value, context) => {
    if (
      value.PUBLIC_GA4_ENABLED === 'true' &&
      !/^G-[A-Z0-9]+$/.test(value.PUBLIC_GA4_MEASUREMENT_ID)
    ) {
      context.addIssue({
        code: 'custom',
        path: ['PUBLIC_GA4_MEASUREMENT_ID'],
        message: 'A valid GA4 measurement ID is required when GA4 is enabled',
      });
    }
  });

export const env = envSchema.parse({
  PUBLIC_SITE_URL: import.meta.env.PUBLIC_SITE_URL,
  PUBLIC_GOOGLE_SITE_VERIFICATION: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION,
  PUBLIC_GA4_ENABLED: import.meta.env.PUBLIC_GA4_ENABLED,
  PUBLIC_GA4_MEASUREMENT_ID: import.meta.env.PUBLIC_GA4_MEASUREMENT_ID,
});

export const siteUrl = new URL(env.PUBLIC_SITE_URL);
export const googleSiteVerification = env.PUBLIC_GOOGLE_SITE_VERIFICATION;
export const ga4ActivationEnabled = env.PUBLIC_GA4_ENABLED === 'true';
export const ga4MeasurementId = env.PUBLIC_GA4_MEASUREMENT_ID;
