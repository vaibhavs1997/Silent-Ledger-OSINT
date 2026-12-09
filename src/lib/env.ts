import { z } from 'zod';

export const canonicalProductionUrl = 'https://www.silentledger.co.in';

const envSchema = z.object({
  PUBLIC_SITE_URL: z
    .string()
    .url()
    .default(canonicalProductionUrl)
    .refine((value) => !/localhost|127\.0\.0\.1/.test(new URL(value).hostname), {
      message: 'PUBLIC_SITE_URL must not use a localhost origin for public metadata',
    }),
  PUBLIC_GOOGLE_SITE_VERIFICATION: z.string().trim().optional().default(''),
});

export const env = envSchema.parse({
  PUBLIC_SITE_URL: import.meta.env.PUBLIC_SITE_URL,
  PUBLIC_GOOGLE_SITE_VERIFICATION: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION,
});

export const siteUrl = new URL(env.PUBLIC_SITE_URL);
export const googleSiteVerification = env.PUBLIC_GOOGLE_SITE_VERIFICATION;
