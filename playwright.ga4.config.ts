import { defineConfig } from '@playwright/test';
import baseConfig from './playwright.config';

process.env.GA4_READINESS = '1';

export default defineConfig({
  ...baseConfig,
  testMatch: '**/ga4-readiness.spec.ts',
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1 --port 4322',
    url: 'http://127.0.0.1:4322',
    reuseExistingServer: false,
    timeout: 120_000,
    env: {
      ASTRO_TELEMETRY_DISABLED: '1',
      PUBLIC_GA4_ENABLED: 'true',
      PUBLIC_GA4_MEASUREMENT_ID: 'G-TEST12345',
    },
  },
  use: {
    ...baseConfig.use,
    baseURL: 'http://127.0.0.1:4322',
  },
});
