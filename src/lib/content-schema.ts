import { z } from 'zod';
import { categories } from './categories';

export const contentTypes = [
  'intelligence-brief',
  'strategic-analysis',
  'research-dossier',
  'data-insight',
  'emerging-signal',
] as const;

export type ContentType = (typeof contentTypes)[number];
export type ContentStatus = 'draft' | 'published' | 'withdrawn';
export type WorkflowStage =
  | 'draft'
  | 'research-verification'
  | 'editorial-review'
  | 'approval'
  | 'publication'
  | 'corrections';
export type AccessClassification = 'free' | 'premium';

const categoryNames = categories.map(({ name }) => name);
export const editorialSlugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);

export const sourceReferenceSchema = z.object({
  id: editorialSlugSchema,
  title: z.string().trim().min(1),
  publisher: z.string().trim().min(1),
  url: z.string().url(),
  accessedAt: z.coerce.date(),
  sourceType: z.enum(['primary', 'secondary', 'dataset']),
  license: z.string().trim().min(1).optional(),
});

export type SourceReference = z.output<typeof sourceReferenceSchema>;

const revisionSchema = z.object({
  date: z.coerce.date(),
  type: z.enum(['correction', 'editorial-update']),
  summary: z.string().trim().min(1),
});

const contentShape = z.object({
  title: z.string().trim().min(1),
  summary: z.string().trim().min(1),
  executiveSummary: z.string().trim().min(1).optional(),
  category: z.enum(categoryNames as [string, ...string[]]),
  tags: z.array(z.string().trim().min(1)).default([]),
  author: z.string().trim().min(1).default('Editorial Desk'),
  authorType: z.enum(['Person', 'Organization']).default('Organization'),
  publicationDate: z.coerce.date(),
  modifiedDate: z.coerce.date().optional(),
  readingTimeMinutes: z.number().int().positive(),
  featuredImage: z
    .object({
      src: z
        .string()
        .trim()
        .regex(/^\/images\/editorial\/[a-z0-9-]+\.(?:webp|avif|jpg)$/),
      alt: z.string().trim().min(1),
      credit: z.string().trim().min(1),
      sourceUrl: z.string().url(),
      license: z.string().trim().min(1),
      illustrative: z.literal(true),
    })
    .optional(),
  confidenceLevel: z.enum(['unassessed', 'low', 'moderate', 'high']).default('unassessed'),
  keyFindings: z.array(z.string().trim().min(1)).default([]),
  researchLimitations: z.array(z.string().trim().min(1)).default([]),
  sources: z.array(sourceReferenceSchema).default([]),
  relatedSlugs: z.array(editorialSlugSchema).default([]),
  revisionHistory: z.array(revisionSchema).default([]),
  isFeatured: z.boolean().default(false),
  status: z.enum(['draft', 'published', 'withdrawn']).default('draft'),
  workflowStage: z
    .enum([
      'draft',
      'research-verification',
      'editorial-review',
      'approval',
      'publication',
      'corrections',
    ])
    .default('draft'),
  access: z.enum(['free', 'premium']).default('free'),
  isSponsored: z.boolean().default(false),
  sponsorshipDisclosure: z.string().trim().min(1).optional(),
  approvedBy: z.string().trim().min(1).optional(),
  approvedAt: z.coerce.date().optional(),
});

export function createContentSchema<T extends ContentType>(contentType: T) {
  return contentShape
    .extend({ contentType: z.literal(contentType) })
    .superRefine((entry, context) => {
      if (entry.status === 'published') {
        if (!['publication', 'corrections'].includes(entry.workflowStage)) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['workflowStage'],
            message: 'Published content must complete editorial approval and publication.',
          });
        }
        if (entry.sources.length === 0) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['sources'],
            message: 'Published content requires at least one source reference.',
          });
        }
        if (entry.keyFindings.length === 0) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['keyFindings'],
            message: 'Published content requires at least one key finding.',
          });
        }
        if (entry.researchLimitations.length === 0) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['researchLimitations'],
            message: 'Published content must state its research limitations.',
          });
        }
        if (!entry.approvedBy || !entry.approvedAt) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['approvedBy'],
            message: 'Published content requires an approver and approval date.',
          });
        }
        if (entry.access === 'premium') {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['access'],
            message: 'Premium content cannot be published without access controls.',
          });
        }
        if (entry.isSponsored && !entry.sponsorshipDisclosure) {
          context.addIssue({
            code: z.ZodIssueCode.custom,
            path: ['sponsorshipDisclosure'],
            message: 'Published sponsored content requires a disclosure.',
          });
        }
      }

      if (entry.workflowStage === 'publication' && entry.status !== 'published') {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['status'],
          message: 'Publication stage requires published status.',
        });
      }

      if (entry.status === 'withdrawn' && entry.workflowStage !== 'corrections') {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['workflowStage'],
          message: 'Withdrawn content must be recorded in the corrections stage.',
        });
      }

      const sourceIds = entry.sources.map(({ id }) => id);
      if (new Set(sourceIds).size !== sourceIds.length) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['sources'],
          message: 'Source reference IDs must be unique within an entry.',
        });
      }

      if (new Set(entry.relatedSlugs).size !== entry.relatedSlugs.length) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['relatedSlugs'],
          message: 'Related content slugs must be unique.',
        });
      }
    });
}

export type EditorialContent = z.output<typeof contentShape> & { contentType: ContentType };

export function isPubliclyPublishable(
  content: Pick<
    EditorialContent,
    | 'status'
    | 'workflowStage'
    | 'sources'
    | 'keyFindings'
    | 'researchLimitations'
    | 'access'
    | 'isSponsored'
  > &
    Partial<Pick<EditorialContent, 'approvedBy' | 'approvedAt' | 'sponsorshipDisclosure'>>,
): boolean {
  return (
    content.status === 'published' &&
    (content.workflowStage === 'publication' || content.workflowStage === 'corrections') &&
    content.sources.length > 0 &&
    content.keyFindings.length > 0 &&
    content.researchLimitations.length > 0 &&
    content.access === 'free' &&
    Boolean(content.approvedBy && content.approvedAt) &&
    (!content.isSponsored || Boolean(content.sponsorshipDisclosure))
  );
}
