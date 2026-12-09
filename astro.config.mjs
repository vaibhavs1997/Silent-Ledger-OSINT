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

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'http://localhost:4321',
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
