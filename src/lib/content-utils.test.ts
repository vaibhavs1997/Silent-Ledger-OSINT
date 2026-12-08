import { describe, expect, it } from 'vitest';
import { createContentSchema } from './content-schema';
import {
  getContentUrl,
  getInlineCitationHref,
  getRelatedContent,
  getSourceAnchor,
  getTagSlug,
  paginateEntries,
} from './content-utils';

const content = (contentType: Parameters<typeof createContentSchema>[0], overrides = {}) =>
  createContentSchema(contentType).parse({
    contentType,
    title: 'Test entry',
    summary: 'Test-only content.',
    category: 'Geopolitics & Strategy',
    publicationDate: '2026-12-09',
    readingTimeMinutes: 1,
    ...overrides,
  });
const record = (
  contentType: Parameters<typeof createContentSchema>[0],
  slug: string,
  overrides = {},
) => ({ slug, data: content(contentType, overrides) });

describe('content utilities', () => {
  it('maps each content kind to its stable public route', () => {
    expect(getContentUrl('intelligence-brief', 'test-entry')).toBe('/intelligence/test-entry');
    expect(getContentUrl('strategic-analysis', 'test-entry')).toBe('/intelligence/test-entry');
    expect(getContentUrl('research-dossier', 'test-entry')).toBe('/research/test-entry');
    expect(getContentUrl('data-insight', 'test-entry')).toBe('/vault/test-entry');
    expect(getContentUrl('emerging-signal', 'test-entry')).toBe('/signals/test-entry');
  });

  it('creates matching source anchors and stable tag slugs', () => {
    expect(getSourceAnchor('public-report')).toBe('source-public-report');
    expect(getInlineCitationHref('public-report')).toBe('#source-public-report');
    expect(getTagSlug('Global Trade & Finance')).toBe('global-trade-finance');
  });

  it('paginates without losing or reordering entries', () => {
    expect(paginateEntries([1, 2, 3], 2)).toEqual([[1, 2], [3]]);
    expect(paginateEntries([], 2)).toEqual([[]]);
    expect(() => paginateEntries([1], 0)).toThrow(RangeError);
  });

  it('ranks related content by explicit links, shared tags, and category', () => {
    const current = record('intelligence-brief', 'current-entry', {
      tags: ['Trade', 'Logistics'],
      relatedSlugs: ['explicit-match'],
    });
    const sameCategory = record('research-dossier', 'category-match', {
      tags: [],
    });
    const tagMatch = record('strategic-analysis', 'tag-match', {
      tags: ['trade'],
      category: 'Global Economy & Trade',
    });
    const explicitMatch = record('emerging-signal', 'explicit-match', {
      tags: [],
      category: 'Global Economy & Trade',
    });
    const unrelated = record('data-insight', 'unrelated-entry', {
      tags: [],
      category: 'India & South Asia',
    });

    expect(
      getRelatedContent(current, [current, sameCategory, tagMatch, explicitMatch, unrelated]),
    ).toEqual([explicitMatch, tagMatch, sameCategory]);
  });
});
