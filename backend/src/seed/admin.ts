import 'dotenv/config';
import { PasswordHasher } from '@nestjs/authentication';
import { PrismaPg } from '@prisma/adapter-pg';
import { z } from 'zod';
import { emailSchema } from '../auth/auth.schemas.js';
import { PrismaClient } from '../generated/prisma/client.js';

/**
 * Creates the dashboard login from ADMIN_EMAIL, ADMIN_PASSWORD and ADMIN_NAME.
 * Run again with a new password to reset it.
 */
const env = z
  .object({
    ADMIN_EMAIL: emailSchema,
    ADMIN_PASSWORD: z.string().min(12).max(200),
    ADMIN_NAME: z.string().trim().min(1).default('Admin'),
  })
  .safeParse(process.env);

if (!env.success) {
  console.error(`Invalid environment:\n${z.prettifyError(env.error)}`);
  process.exit(1);
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

try {
  const { ADMIN_EMAIL: email, ADMIN_NAME: name } = env.data;
  const password = await new PasswordHasher().hash(env.data.ADMIN_PASSWORD);
  await prisma.user.upsert({
    where: { email },
    create: { email, name, password },
    update: { name, password },
  });
  console.log(`admin ready: ${email}`);
} finally {
  await prisma.$disconnect();
}
