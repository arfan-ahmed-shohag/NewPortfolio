import { z } from 'zod';

// Visitors send this without signing in and every word is paid for, so all of
// it has a limit.
export const chatBodySchema = z.object({
  message: z.string().trim().min(1).max(1000),
  /** The conversation so far, oldest first, without the new message. */
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant']),
        content: z.string().trim().min(1).max(4000),
      }),
    )
    .max(10)
    .default([]),
});
export type ChatBody = z.infer<typeof chatBodySchema>;
