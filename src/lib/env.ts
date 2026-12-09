import { z } from 'zod';

const envSchema = z.object({
  PUBLIC_SITE_URL: z.string().url().default('http://localhost:4321'),
  PUBLIC_GOOGLE_SITE_VERIFICATION: z.string().trim().optional().default(''),
});

export const env = envSchema.parse({
  PUBLIC_SITE_URL: import.meta.env.PUBLIC_SITE_URL,
  PUBLIC_GOOGLE_SITE_VERIFICATION: import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION,
});

export const siteUrl = new URL(env.PUBLIC_SITE_URL);
export const googleSiteVerification = env.PUBLIC_GOOGLE_SITE_VERIFICATION;
