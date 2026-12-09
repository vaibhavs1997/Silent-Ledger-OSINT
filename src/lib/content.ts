import { getCollection, type CollectionEntry } from 'astro:content';
import { editorialSlugSchema, isPubliclyPublishable } from './content-schema';
import { getContentUrl } from './content-utils';

type EditorialCollectionEntry =
  | CollectionEntry<'briefs'>
  | CollectionEntry<'analysis'>
  | CollectionEntry<'dossiers'>
  | CollectionEntry<'insights'>
  | CollectionEntry<'signals'>;

export type EditorialEntry = EditorialCollectionEntry & { slug: string };

export async function getAllContentEntries(): Promise<EditorialEntry[]> {
  const [briefs, analysis, dossiers, insights, signals] = await Promise.all([
    getCollection('briefs'),
    getCollection('analysis'),
    getCollection('dossiers'),
    getCollection('insights'),
    getCollection('signals'),
  ]);
  const entries: EditorialEntry[] = [
    ...briefs,
    ...analysis,
    ...dossiers,
    ...insights,
    ...signals,
  ].map((entry) => ({ ...entry, slug: entry.id }));
  const seenUrls = new Set<string>();

  for (const entry of entries) {
    if (!editorialSlugSchema.safeParse(entry.slug).success) {
      throw new Error(`Invalid editorial content slug: ${entry.slug}`);
    }
    const url = getContentUrl(entry.data.contentType, entry.slug);
    if (seenUrls.has(url)) {
      throw new Error(`Duplicate editorial content URL: ${url}`);
    }
    seenUrls.add(url);
  }

  return entries;
}

export async function getPublishedContent(): Promise<EditorialEntry[]> {
  return (await getAllContentEntries())
    .filter(({ data }) => isPubliclyPublishable(data))
    .sort(
      (left, right) => right.data.publicationDate.valueOf() - left.data.publicationDate.valueOf(),
    );
}
