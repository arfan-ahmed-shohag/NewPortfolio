import { z } from 'zod';

/** For adding a company and for renaming one. */
export const companySchema = z.object({
  name: z.string().trim().min(1).max(100),
});
export type CompanyInput = z.infer<typeof companySchema>;
