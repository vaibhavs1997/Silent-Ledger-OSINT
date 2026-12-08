import { defineCollection, z } from 'astro:content';
import { categories } from '../lib/categories';

const categoryNames = categories.map(({ name }) => name);

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(categoryNames as [string, ...string[]]),
    executiveSummary: z.string(),
    tags: z.array(z.string()),
    status: z.enum(['draft', 'published', 'withdrawn']),
    sources: z
      .array(
        z.object({
          title: z.string(),
          url: z.string().url().optional(),
          accessed: z.coerce.date().optional(),
        }),
      )
      .default([]),
  }),
});

export const collections = { posts };
