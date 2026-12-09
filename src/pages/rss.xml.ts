import type { APIRoute } from 'astro';
import { getPublishedContent } from '../lib/content';
import { getContentUrl } from '../lib/content-utils';
import { siteUrl } from '../lib/env';

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

export const GET: APIRoute = async () => {
  const entries = await getPublishedContent();
  const items = entries
    .map(({ data, slug }) => {
      const url = new URL(getContentUrl(data.contentType, slug), siteUrl).href;
      return `<item><title>${escapeXml(data.title)}</title><description>${escapeXml(data.summary)}</description><link>${escapeXml(url)}</link><guid isPermaLink="true">${escapeXml(url)}</guid><pubDate>${data.publicationDate.toUTCString()}</pubDate><category>${escapeXml(data.category)}</category></item>`;
    })
    .join('');
  const body = `<?xml version="1.0" encoding="UTF-8" ?><rss version="2.0"><channel><title>Silent Ledger OSINT</title><description>Independent, evidence-led analysis.</description><link>${siteUrl.href}</link>${items}</channel></rss>`;
  return new Response(body, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
