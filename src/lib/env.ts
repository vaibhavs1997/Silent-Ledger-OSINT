import { z } from 'zod';

const envSchema = z.object({
  PUBLIC_SITE_URL: z.string().url().default('http://localhost:4321'),
});

export const env = envSchema.parse({
  PUBLIC_SITE_URL: import.meta.env.PUBLIC_SITE_URL,
});

export const siteUrl = new URL(env.PUBLIC_SITE_URL);
