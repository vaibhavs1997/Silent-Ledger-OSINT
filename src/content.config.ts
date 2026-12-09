import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { createContentSchema } from './lib/content-schema';

const briefs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/briefs' }),
  schema: createContentSchema('intelligence-brief'),
});
const analysis = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/analysis' }),
  schema: createContentSchema('strategic-analysis'),
});
const dossiers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dossiers' }),
  schema: createContentSchema('research-dossier'),
});
const insights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/insights' }),
  schema: createContentSchema('data-insight'),
});
const signals = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/signals' }),
  schema: createContentSchema('emerging-signal'),
});

export const collections = {
  briefs,
  analysis,
  dossiers,
  insights,
  signals,
};
