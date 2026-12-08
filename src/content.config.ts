import { defineCollection } from 'astro:content';
import { createContentSchema } from './lib/content-schema';

export const collections = {
  briefs: defineCollection({ type: 'content', schema: createContentSchema('intelligence-brief') }),
  analysis: defineCollection({
    type: 'content',
    schema: createContentSchema('strategic-analysis'),
  }),
  dossiers: defineCollection({ type: 'content', schema: createContentSchema('research-dossier') }),
  insights: defineCollection({ type: 'content', schema: createContentSchema('data-insight') }),
  signals: defineCollection({ type: 'content', schema: createContentSchema('emerging-signal') }),
};
