import type { APIRoute } from 'astro';
import { siteUrl } from '../lib/env';

export const GET: APIRoute = () => {
  const body = [
    `User-agent: *`,
    `Allow: /`,
    `Disallow: /search`,
    `Disallow: /design-system`,
    `Sitemap: ${new URL('/sitemap-index.xml', siteUrl)}`,
  ].join('\n');

  return new Response(`${body}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
