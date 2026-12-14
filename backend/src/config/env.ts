import { z } from 'zod';

/** What the API needs from the environment. Checked once, at startup. */
const envSchema = z.looseObject({
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
});

export function validateEnv(env: Record<string, unknown>) {
  const result = envSchema.safeParse(env);
  if (!result.success) {
    // Names the variable and the rule, never the value.
    throw new Error(`Invalid environment:\n${z.prettifyError(result.error)}`);
  }
  return result.data;
}
