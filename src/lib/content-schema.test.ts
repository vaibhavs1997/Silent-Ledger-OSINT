import { describe, expect, it } from 'vitest';
import { createContentSchema, editorialSlugSchema, isPubliclyPublishable } from './content-schema';

const publishedBrief = {
  contentType: 'intelligence-brief',
  title: 'Test publication',
  slug: 'test-publication',
  summary: 'Test-only content used to validate the publishing schema.',
  category: 'Geopolitics & Strategy',
  publicationDate: '2026-12-09',
  readingTimeMinutes: 2,
  keyFindings: ['A test-only finding.'],
  researchLimitations: ['This fixture contains no research.'],
  sources: [
    {
      id: 'test-source',
      title: 'Test source',
      publisher: 'Test publisher',
      url: 'https://example.com/source',
      accessedAt: '2026-12-09',
      sourceType: 'primary',
    },
  ],
  status: 'published',
  workflowStage: 'publication',
  approvedBy: 'Test editor',
  approvedAt: '2026-12-09',
} as const;

describe('content schema publication gate', () => {
  const schema = createContentSchema('intelligence-brief');

  it('accepts stable URL slugs and rejects malformed slugs', () => {
    expect(editorialSlugSchema.safeParse('supply-chain-resilience').success).toBe(true);
    expect(editorialSlugSchema.safeParse('Supply Chain/Resilience').success).toBe(false);
  });

  it('accepts a fully approved, sourced publication', () => {
    const result = schema.parse(publishedBrief);

    expect(isPubliclyPublishable(result)).toBe(true);
  });

  it('keeps drafts and unapproved entries out of public content', () => {
    const draft = schema.parse({
      ...publishedBrief,
      status: 'draft',
      workflowStage: 'editorial-review',
      approvedBy: undefined,
      approvedAt: undefined,
    });

    expect(isPubliclyPublishable(draft)).toBe(false);
    expect(
      schema.safeParse({
        ...publishedBrief,
        workflowStage: 'editorial-review',
      }).success,
    ).toBe(false);
  });

  it('requires sources, findings, limitations, and approval before publication', () => {
    const result = schema.safeParse({
      ...publishedBrief,
      sources: [],
      keyFindings: [],
      researchLimitations: [],
      approvedBy: undefined,
      approvedAt: undefined,
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const issueFields = result.error.issues.map((issue) => issue.path[0]);
      expect(issueFields).toEqual(
        expect.arrayContaining(['sources', 'keyFindings', 'researchLimitations', 'approvedBy']),
      );
    }
  });

  it('does not publish premium or undisclosed sponsored content', () => {
    expect(schema.safeParse({ ...publishedBrief, access: 'premium' }).success).toBe(false);
    expect(schema.safeParse({ ...publishedBrief, isSponsored: true }).success).toBe(false);
  });

  it('requires unique source IDs and related slugs', () => {
    const duplicateSource = publishedBrief.sources[0];
    expect(
      schema.safeParse({
        ...publishedBrief,
        sources: [duplicateSource, duplicateSource],
      }).success,
    ).toBe(false);
    expect(
      schema.safeParse({
        ...publishedBrief,
        relatedSlugs: ['related-entry', 'related-entry'],
      }).success,
    ).toBe(false);
  });
});
