import { Logger } from '@nestjs/common';
import { createTransport, type SendMailOptions } from 'nodemailer';
import { z } from 'zod';

/** What the contact form sends with, or `null` while SMTP isn't set up. */
export interface Mailer {
  transport: { sendMail(mail: SendMailOptions): Promise<unknown> };
  from: string;
  to: string;
}

/** Injection token of the `Mailer | null`. The tests put a fake behind it. */
export const MAILER = Symbol('MAILER');

const settingsSchema = z.object({
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535).default(587),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  CONTACT_TO_EMAIL: z.email(),
  CONTACT_FROM_EMAIL: z.string().min(1).optional(),
});

export const MAIL_VARIABLES = Object.keys(settingsSchema.shape);

/**
 * The SMTP settings, or `null` when they are missing or wrong. They are not
 * part of `config/env.ts` on purpose: a mistake here must switch off the
 * contact form only, not stop the whole API at startup.
 */
export function readMailSettings(env: Record<string, unknown>) {
  const logger = new Logger('Mailer');
  // A variable left empty in `.env` counts as not set.
  const given = Object.fromEntries(
    MAIL_VARIABLES.map((name) => [name, env[name]]).filter(
      ([, value]) => typeof value === 'string' && value.trim() !== '',
    ),
  );
  if (Object.keys(given).length === 0) {
    logger.log('The contact form sends no mail: SMTP is not set up.');
    return null;
  }

  const result = settingsSchema.safeParse(given);
  if (!result.success) {
    // Names the variables, never their values.
    const names = new Set(result.error.issues.map((issue) => issue.path[0]));
    logger.warn(
      `The contact form sends no mail: check ${[...names].join(', ')}.`,
    );
    return null;
  }

  const settings = result.data;
  // Most mailboxes only send from their own address, which is the SMTP user
  // unless the provider hands out a separate login name.
  const sender = z.email().safeParse(settings.SMTP_USER).success
    ? settings.SMTP_USER
    : settings.CONTACT_TO_EMAIL;
  return {
    host: settings.SMTP_HOST,
    port: settings.SMTP_PORT,
    user: settings.SMTP_USER,
    password: settings.SMTP_PASSWORD,
    to: settings.CONTACT_TO_EMAIL,
    from: settings.CONTACT_FROM_EMAIL ?? `Portfolio <${sender}>`,
  };
}

export function createMailer(env: Record<string, unknown>): Mailer | null {
  const settings = readMailSettings(env);
  if (!settings) return null;

  return {
    from: settings.from,
    to: settings.to,
    // Nothing connects here. Without a pool every message opens its own
    // connection and closes it, so a serverless function (Vercel) that is
    // frozen between requests never holds a dead one.
    transport: createTransport({
      host: settings.host,
      port: settings.port,
      // 465 speaks TLS from the first byte; 587 and 25 upgrade with STARTTLS.
      secure: settings.port === 465,
      auth: { user: settings.user, pass: settings.password },
      // The defaults wait for minutes: a visitor's request must not.
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    }),
  };
}
