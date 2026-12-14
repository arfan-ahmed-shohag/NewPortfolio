import {
  createProjectSchema,
  publicProjectsQuerySchema,
  updateProjectSchema,
} from './projects.schemas.js';

const required = {
  title: 'Portfolio',
  categoryId: '3f0b1c1e-4a55-4d52-9c0e-0a8f3f7f8b11',
  client: 'Arfan',
  summary: 'A portfolio site',
};

describe('createProjectSchema', () => {
  it('fills in what is left out', () => {
    expect(createProjectSchema.parse(required)).toEqual({
      ...required,
      company: null,
      role: 'FULLSTACK_DEVELOPER',
      workType: 'REMOTE',
      overview: null,
      challenge: null,
      solution: null,
      features: [],
      technologies: [],
      coverImageUrl: null,
      coverImageId: null,
      liveUrl: null,
      githubUrl: null,
      gallery: [],
      isFeatured: false,
      sortOrder: 0,
      status: 'DRAFT',
    });
  });

  it('needs a category', () => {
    const { categoryId: _, ...rest } = required;
    expect(createProjectSchema.safeParse(rest).success).toBe(false);
  });

  it('stores empty optional fields as null', () => {
    const project = createProjectSchema.parse({
      ...required,
      liveUrl: ' ',
      overview: '',
      company: '',
    });
    expect(project).toMatchObject({
      liveUrl: null,
      overview: null,
      company: null,
    });
  });

  it.each(['javascript:alert(1)', 'data:text/html,x', 'example.com'])(
    'refuses %s as a link',
    (liveUrl) => {
      const result = createProjectSchema.safeParse({ ...required, liveUrl });
      expect(result.success).toBe(false);
    },
  );

  it('keeps each technology once, in order', () => {
    const { technologies } = createProjectSchema.parse({
      ...required,
      technologies: ['React', 'Node.js', 'react', 'Prisma'],
    });
    expect(technologies).toEqual(['React', 'Node.js', 'Prisma']);
  });
});

describe('updateProjectSchema', () => {
  it('returns only the fields it was given', () => {
    expect(updateProjectSchema.parse({ title: 'New' })).toEqual({
      title: 'New',
    });
  });

  it('can clear an optional field', () => {
    expect(updateProjectSchema.parse({ liveUrl: null })).toEqual({
      liveUrl: null,
    });
  });

  it('refuses an empty change', () => {
    expect(updateProjectSchema.safeParse({}).success).toBe(false);
  });
});

describe('publicProjectsQuerySchema', () => {
  it('reads "false" as false', () => {
    expect(publicProjectsQuerySchema.parse({ featured: 'false' })).toEqual({
      featured: false,
    });
  });
});
