export const categories = [
  {
    name: 'Geopolitics & Strategy',
    slug: 'geopolitics-strategy',
    description: 'Statecraft, strategic competition, and shifts in international alignment.',
  },
  {
    name: 'Global Economy & Trade',
    slug: 'global-economy-trade',
    description: 'Trade, industrial policy, capital flows, and the global economic system.',
  },
  {
    name: 'Technology & Strategic Resources',
    slug: 'technology-strategic-resources',
    description: 'Critical technologies, supply chains, and resources with strategic importance.',
  },
  {
    name: 'India & South Asia',
    slug: 'india-south-asia',
    description: 'Political, economic, and strategic developments across India and South Asia.',
  },
] as const;

export type Category = (typeof categories)[number];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((category) => category.slug === slug);
}
