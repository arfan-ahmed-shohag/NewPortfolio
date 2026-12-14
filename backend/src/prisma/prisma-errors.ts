import { Prisma } from '../generated/prisma/client.js';

const hasCode = (error: unknown, ...codes: string[]) =>
  error instanceof Prisma.PrismaClientKnownRequestError &&
  codes.includes(error.code);

/** Another row already has this unique value. */
export const isUniqueViolation = (error: unknown) => hasCode(error, 'P2002');

/** A row points at one that doesn't exist, or is still pointed at. */
export const isRelationViolation = (error: unknown) =>
  hasCode(error, 'P2003', 'P2014');

/** The row to update or delete isn't there. */
export const isMissingRow = (error: unknown) => hasCode(error, 'P2025');
