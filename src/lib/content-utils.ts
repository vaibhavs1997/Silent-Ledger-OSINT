import type { EditorialContent } from './content-schema';

export const ARCHIVE_PAGE_SIZE = 12;

export interface EditorialRecord {
  slug: string;
  data: EditorialContent;
}

export function getContentUrl(contentType: EditorialContent['contentType'], slug: string): string {
  switch (contentType) {
    case 'intelligence-brief':
    case 'strategic-analysis':
      return `/intelligence/${slug}`;
    case 'research-dossier':
      return `/research/${slug}`;
    case 'data-insight':
      return `/vault/${slug}`;
    case 'emerging-signal':
      return `/signals/${slug}`;
    default:
      throw new Error(`Unsupported editorial content type: ${contentType}`);
  }
}

export function getSourceAnchor(sourceId: string): string {
  return `source-${sourceId}`;
}

export function getInlineCitationHref(sourceId: string): string {
  return `#${getSourceAnchor(sourceId)}`;
}

export function getTagSlug(tag: string): string {
  return tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function paginateEntries<T>(entries: T[], pageSize: number): T[][] {
  if (!Number.isInteger(pageSize) || pageSize < 1) {
    throw new RangeError('Page size must be a positive integer.');
  }
  if (entries.length === 0) return [[]];

  const pages: T[][] = [];
  for (let offset = 0; offset < entries.length; offset += pageSize) {
    pages.push(entries.slice(offset, offset + pageSize));
  }
  return pages;
}

export function getRelatedContent(
  current: EditorialRecord,
  candidates: EditorialRecord[],
  limit = 3,
): EditorialRecord[] {
  if (!Number.isInteger(limit) || limit < 1) {
    throw new RangeError('Related content limit must be a positive integer.');
  }

  const currentTags = new Set(current.data.tags.map((tag) => tag.toLowerCase()));
  return candidates
    .filter((candidate) => candidate.slug !== current.slug)
    .map((candidate) => {
      const explicit = current.data.relatedSlugs.includes(candidate.slug);
      const sharedTags = candidate.data.tags.filter((tag) =>
        currentTags.has(tag.toLowerCase()),
      ).length;
      const sameCategory = candidate.data.category === current.data.category;
      return {
        candidate,
        score: (explicit ? 100 : 0) + sharedTags * 2 + (sameCategory ? 1 : 0),
      };
    })
    .filter(({ score }) => score > 0)
    .sort(
      (left, right) =>
        right.score - left.score ||
        right.candidate.data.publicationDate.valueOf() -
          left.candidate.data.publicationDate.valueOf(),
    )
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
