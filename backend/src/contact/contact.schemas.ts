import { z } from 'zod';

const nameError = 'Please enter your name.';
const emailError = 'Please enter a valid email address.';
const messageError = 'Your message should be between 10 and 3000 characters.';

const messageSchema = z.object({
  // One line: the name goes into the mail's subject.
  name: z
    .string(nameError)
    .transform((value) => value.trim().replace(/\s+/g, ' '))
    .pipe(z.string().min(2, nameError).max(100, nameError)),
  email: z
    .string(emailError)
    .trim()
    .max(200, emailError)
    .pipe(z.email(emailError)),
  message: z
    .string(messageError)
    .trim()
    .min(10, messageError)
    .max(3000, messageError),
});
export type ContactMessage = z.infer<typeof messageSchema>;

/**
 * What the contact form posts. `company` is a field people never see: when it
 * is filled in, a bot wrote the message and the result is `null`, whatever the
 * other fields hold.
 */
export const contactSchema = z
  .looseObject({ company: z.unknown().optional() }, 'Invalid request.')
  .transform((body, ctx): ContactMessage | null => {
    if (typeof body.company === 'string' && body.company.trim() !== '') {
      return null;
    }
    const result = messageSchema.safeParse(body);
    if (result.success) return result.data;
    // One sentence the form can show as it is: no field path in front of it.
    ctx.issues.push({
      code: 'custom',
      message: result.error.issues[0].message,
      input: body,
    });
    return z.NEVER;
  });
export type ContactBody = z.infer<typeof contactSchema>;
