import { defineCollection, z } from 'astro:content';

const posts = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(['Geopolitics & Strategy', 'Economic Warfare', 'Historical Parallels']),
    executiveSummary: z.string(),
    tags: z.array(z.string()),
    status: z.enum(['draft', 'published']),
  }),
});

export const collections = { posts };
