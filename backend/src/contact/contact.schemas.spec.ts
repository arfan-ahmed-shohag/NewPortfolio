import { contactSchema } from './contact.schemas.js';

const valid = {
  name: 'Jane Doe',
  email: 'jane@example.com',
  message: 'I would like to talk about a project.',
};

const errorOf = (body: unknown) =>
  contactSchema.safeParse(body).error?.issues.map(({ message, path }) => ({
    message,
    path,
  }));

describe('contactSchema', () => {
  it('trims the fields and drops the empty hidden one', () => {
    expect(
      contactSchema.parse({
        name: '  Jane Doe ',
        email: ' jane@example.com ',
        message: `  ${valid.message}\n`,
        company: '  ',
      }),
    ).toEqual(valid);
  });

  it('keeps the name on one line', () => {
    const { name } = contactSchema.parse({
      ...valid,
      name: 'Jane\r\nBcc: someone@example.com',
    })!;
    expect(name).toBe('Jane Bcc: someone@example.com');
  });

  it.each([
    ['a missing name', { name: undefined }, 'Please enter your name.'],
    ['a short name', { name: ' J ' }, 'Please enter your name.'],
    ['a long name', { name: 'J'.repeat(101) }, 'Please enter your name.'],
    ['a name that is no text', { name: 42 }, 'Please enter your name.'],
    [
      'a wrong email',
      { email: 'jane@example' },
      'Please enter a valid email address.',
    ],
    [
      'an email with a space',
      { email: 'jane doe@example.com' },
      'Please enter a valid email address.',
    ],
    [
      'a long email',
      { email: `${'j'.repeat(190)}@example.com` },
      'Please enter a valid email address.',
    ],
    [
      'a short message',
      { message: ' too short ' },
      'Your message should be between 10 and 3000 characters.',
    ],
    [
      'a long message',
      { message: 'm'.repeat(3001) },
      'Your message should be between 10 and 3000 characters.',
    ],
  ])('refuses %s with one sentence', (_, change, message) => {
    // No path: the form shows the sentence as it is.
    expect(errorOf({ ...valid, ...change })).toEqual([{ message, path: [] }]);
  });

  it('names the first wrong field only', () => {
    expect(errorOf({})).toEqual([
      { message: 'Please enter your name.', path: [] },
    ]);
  });

  it('accepts the longest name and message', () => {
    const longest = {
      ...valid,
      name: 'J'.repeat(100),
      message: 'm'.repeat(3000),
    };
    expect(contactSchema.parse(longest)).toEqual(longest);
  });

  it.each([null, 'text', []])(
    'refuses a body that is no object: %j',
    (body) => {
      expect(contactSchema.safeParse(body).success).toBe(false);
    },
  );

  it('answers null to a bot, whatever the other fields hold', () => {
    expect(contactSchema.parse({ ...valid, company: 'Acme' })).toBeNull();
    expect(contactSchema.parse({ company: 'Acme' })).toBeNull();
  });
});
