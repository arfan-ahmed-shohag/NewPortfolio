import { z } from 'zod';
import {
  ProjectRole,
  ProjectStatus,
  WorkType,
} from '../generated/prisma/enums.js';
import { slugSchema } from '../lib/slug.js';

const line = (max: number) => z.string().trim().min(1).max(max);

/** Text that may be left out: an empty string is stored as null. */
const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .nullable()
    .transform((value) => value || null);

const webUrl = z
  .url({ protocol: /^https?$/, error: 'Must be an http(s) link' })
  .max(2000);
const optionalUrl = optionalText(2000).pipe(webUrl.nullable());

/** Names once each, whatever their case: the first spelling wins. */
const uniqueNames = (names: string[]) => {
  const keys = names.map((name) => name.toLowerCase());
  return names.filter((_, index) => keys.indexOf(keys[index]) === index);
};

// No defaults here: `.partial()` keeps them, so a PATCH would reset every
// field it doesn't mention. They belong to the create schema.
const fields = {
  title: line(150),
  slug: slugSchema,
  categoryId: z.uuid(),
  companyId: z.uuid().nullable(),
  client: line(150),
  role: z.enum(ProjectRole),
  workType: z.enum(WorkType),
  summary: line(500),
  overview: optionalText(10_000),
  challenge: optionalText(10_000),
  solution: optionalText(10_000),
  features: z.array(line(300)).max(30),
  technologies: z.array(line(60)).max(40).transform(uniqueNames),
  coverImageUrl: optionalUrl,
  coverImageId: optionalText(300),
  liveUrl: optionalUrl,
  githubUrl: optionalUrl,
  gallery: z.array(z.object({ label: line(100), url: webUrl })).max(20),
  isFeatured: z.boolean(),
  sortOrder: z.int().min(0).max(10_000),
  status: z.enum(ProjectStatus),
};

export const createProjectSchema = z.object({
  ...fields,
  slug: fields.slug.optional(),
  companyId: fields.companyId.default(null),
  role: fields.role.default('FULLSTACK_DEVELOPER'),
  workType: fields.workType.default('REMOTE'),
  overview: fields.overview.default(null),
  challenge: fields.challenge.default(null),
  solution: fields.solution.default(null),
  features: fields.features.default([]),
  technologies: fields.technologies.default([]),
  coverImageUrl: fields.coverImageUrl.default(null),
  coverImageId: fields.coverImageId.default(null),
  liveUrl: fields.liveUrl.default(null),
  githubUrl: fields.githubUrl.default(null),
  gallery: fields.gallery.default([]),
  isFeatured: fields.isFeatured.default(false),
  sortOrder: fields.sortOrder.default(0),
  status: fields.status.default('DRAFT'),
});
export type CreateProject = z.infer<typeof createProjectSchema>;

export const updateProjectSchema = z
  .object(fields)
  .partial()
  .refine((value) => Object.keys(value).length > 0, 'Nothing to update');
export type UpdateProject = z.infer<typeof updateProjectSchema>;

export const publicProjectsQuerySchema = z.object({
  category: slugSchema.optional(),
  featured: z.stringbool().optional(),
});
export type PublicProjectsQuery = z.infer<typeof publicProjectsQuerySchema>;

export const adminProjectsQuerySchema = z.object({
  search: z.string().trim().max(100).optional(),
  status: z.enum(ProjectStatus).optional(),
  categoryId: z.uuid().optional(),
  page: z.coerce.number().int().min(1).max(10_000).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(20),
});
export type AdminProjectsQuery = z.infer<typeof adminProjectsQuerySchema>;
