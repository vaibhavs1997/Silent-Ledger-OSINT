import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwind from '@astrojs/tailwind';

const stakeholderApprovalRequired = new Set([
  '/methodology',
  '/editorial-policy',
  '/corrections',
  '/privacy',
  '/terms',
  '/disclaimer',
]);
const canonicalProductionUrl = 'https://www.silentledger.co.in';

export default defineConfig({
  devToolbar: { enabled: false },
  site: process.env.PUBLIC_SITE_URL || canonicalProductionUrl,
  integrations: [
    tailwind(),
    sitemap({
      filter: (page) => {
        const pathname = new URL(page).pathname.replace(/\/$/, '') || '/';
        return (
          !pathname.includes('/briefs/supply-chain-fragmentation.md') &&
          pathname !== '/design-system' &&
          pathname !== '/search' &&
          !stakeholderApprovalRequired.has(pathname)
        );
      },
    }),
  ],
});
