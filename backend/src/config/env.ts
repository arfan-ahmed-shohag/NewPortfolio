import { z } from 'zod';

/** What the API needs from the environment. Checked once, at startup. */
const envSchema = z.looseObject({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  OPENROUTER_API_KEY: z.string().min(1),
  OPENROUTER_CHAT_MODEL: z.string().min(1),
  OPENROUTER_EMBEDDING_MODEL: z.string().min(1),
});

export function validateEnv(env: Record<string, unknown>) {
  const result = envSchema.safeParse(env);
  if (!result.success) {
    // Names the variable and the rule, never the value.
    throw new Error(`Invalid environment:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
