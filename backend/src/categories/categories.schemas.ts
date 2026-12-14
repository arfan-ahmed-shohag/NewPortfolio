import { z } from 'zod';
import { slugSchema } from '../lib/slug.js';

const fields = {
  name: z.string().trim().min(1).max(60),
  slug: slugSchema,
  sortOrder: z.int().min(0).max(10_000),
};

export const createCategorySchema = z.object({
  ...fields,
  slug: fields.slug.optional(),
  sortOrder: fields.sortOrder.default(0),
});
export type CreateCategory = z.infer<typeof createCategorySchema>;

export const updateCategorySchema = z
  .object(fields)
  .partial()
  .refine((value) => Object.keys(value).length > 0, 'Nothing to update');
export type UpdateCategory = z.infer<typeof updateCategorySchema>;
