import { slugify, slugSchema } from './slug.js';

describe('slugify', () => {
  it.each([
    ['Zero Olympiad', 'zero-olympiad'],
    ['  Café & Co.  ', 'cafe-co'],
    ['Next.js 16!', 'next-js-16'],
    ['আমার প্রজেক্ট', ''],
  ])('%s → "%s"', (text, slug) => {
    expect(slugify(text)).toBe(slug);
  });

  it('always makes a valid slug, also when it cuts a long title', () => {
    const slug = slugify(`${'a'.repeat(119)} long title`);
    expect(slugSchema.safeParse(slug).success).toBe(true);
  });
});
