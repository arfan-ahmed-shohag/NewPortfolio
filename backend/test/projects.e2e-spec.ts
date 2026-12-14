import { createTestApp, signedIn } from './create-test-app.js';

type TestApp = Awaited<ReturnType<typeof createTestApp>>;
const missingId = '3f0b1c1e-4a55-4d52-9c0e-0a8f3f7f8b11';

describe('projects, categories and companies', () => {
  let t: TestApp;
  let api: Awaited<ReturnType<typeof signedIn>>;
  let categoryId: string;
  let companyId: string;

  const addProject = (fields: object = {}) =>
    api.post('/api/admin/projects').send({
      title: 'My Project',
      categoryId,
      client: 'Client',
      summary: 'Summary',
      ...fields,
    });

  beforeAll(async () => {
    t = await createTestApp();
    api = await signedIn(t.app);
  });
  afterAll(() => t.app.close());

  beforeEach(async () => {
    await t.prisma.project.deleteMany();
    await t.prisma.category.deleteMany();
    await t.prisma.company.deleteMany();
    await t.prisma.technology.deleteMany();
    const { body } = await api
      .post('/api/admin/categories')
      .send({ name: 'Full Stack' })
      .expect(201);
    expect(body).toMatchObject({ name: 'Full Stack', slug: 'full-stack' });
    categoryId = body.id;
    const company = await api
      .post('/api/admin/companies')
      .send({ name: 'Exprovia' })
      .expect(201);
    companyId = company.body.id;
  });

  it('adds a project with its category, company, stack and gallery', async () => {
    const { body } = await addProject({
      companyId,
      technologies: ['React', 'NestJS'],
      gallery: [
        { label: 'Home', url: 'https://example.com/b.webp' },
        { label: 'About', url: 'https://example.com/a.webp' },
      ],
    }).expect(201);

    expect(body).toMatchObject({
      slug: 'my-project',
      status: 'DRAFT',
      category: { id: categoryId, name: 'Full Stack', slug: 'full-stack' },
      company: { id: companyId, name: 'Exprovia' },
      technologies: ['React', 'NestJS'],
    });
    expect(body.gallery.map((image: { label: string }) => image.label)).toEqual(
      ['Home', 'About'],
    );
    expect(body).not.toHaveProperty('categoryId');
  });

  it('reuses technologies whatever their case', async () => {
    await addProject({ technologies: ['React'] });
    const { body } = await addProject({
      title: 'Second',
      technologies: ['react', 'Prisma'],
    }).expect(201);

    expect(body.technologies).toEqual(['React', 'Prisma']);
    const names = await api.get('/api/admin/projects/technologies').expect(200);
    expect(names.body).toEqual(['Prisma', 'React']);
  });

  it('refuses a taken slug and leaves nothing behind', async () => {
    await addProject().expect(201);
    await addProject({ technologies: ['Rust'] }).expect(409);
    expect(await t.prisma.technology.count()).toBe(0);
  });

  it('refuses an unknown category or company', async () => {
    await addProject({ categoryId: missingId }).expect(400);
    await addProject({ companyId: missingId }).expect(400);
  });

  it('changes only the fields it is given', async () => {
    const { body: before } = await addProject({
      companyId,
      technologies: ['React'],
      isFeatured: true,
      liveUrl: 'https://example.com',
      gallery: [{ label: 'Home', url: 'https://example.com/a.webp' }],
    });
    const { body: after } = await api
      .patch(`/api/admin/projects/${before.id}`)
      .send({ title: 'Renamed' })
      .expect(200);
    expect(after).toEqual({
      ...before,
      title: 'Renamed',
      updatedAt: after.updatedAt,
    });
  });

  it('replaces lists and clears the company', async () => {
    const { body } = await addProject({
      companyId,
      technologies: ['React', 'NestJS'],
      gallery: [{ label: 'Home', url: 'https://example.com/a.webp' }],
    });
    const { body: after } = await api
      .patch(`/api/admin/projects/${body.id}`)
      .send({ technologies: ['NestJS'], gallery: [], companyId: null })
      .expect(200);
    expect(after).toMatchObject({
      technologies: ['NestJS'],
      gallery: [],
      company: null,
    });
  });

  it('deletes a project with its gallery and stack', async () => {
    const { body } = await addProject({
      technologies: ['React'],
      gallery: [{ label: 'Home', url: 'https://example.com/a.webp' }],
    });
    await api.delete(`/api/admin/projects/${body.id}`).expect(204);
    await api.get(`/api/admin/projects/${body.id}`).expect(404);
    await api.delete(`/api/admin/projects/${body.id}`).expect(404);
    expect(await t.prisma.projectImage.count()).toBe(0);
    expect(await t.prisma.projectTechnology.count()).toBe(0);
  });

  it('searches, filters and pages the dashboard list', async () => {
    await addProject({ title: 'Alpha', status: 'PUBLISHED', sortOrder: 1 });
    const alpha = await api
      .post('/api/admin/companies')
      .send({ name: 'Alpha Ltd' });
    await addProject({
      title: 'Beta',
      companyId: alpha.body.id,
      sortOrder: 2,
    });
    await addProject({ title: 'Gamma', sortOrder: 3 });
    const titles = async (query: string) => {
      const { body } = await api.get(`/api/admin/projects?${query}`);
      return [body.total, body.items.map((p: { title: string }) => p.title)];
    };
    expect(await titles('')).toEqual([3, ['Alpha', 'Beta', 'Gamma']]);
    expect(await titles('search=alpha')).toEqual([2, ['Alpha', 'Beta']]);
    expect(await titles('status=PUBLISHED')).toEqual([1, ['Alpha']]);
    expect(await titles('page=2&pageSize=2')).toEqual([3, ['Gamma']]);
    expect(await titles(`categoryId=${missingId}`)).toEqual([0, []]);
  });

  it('shows visitors published projects only', async () => {
    await addProject({ title: 'Live', status: 'PUBLISHED', isFeatured: true });
    await addProject({ title: 'Hidden' });

    const { body } = await t.http.get('/api/projects').expect(200);
    expect(body.map((p: { slug: string }) => p.slug)).toEqual(['live']);
    await t.http.get('/api/projects/live').expect(200);
    await t.http.get('/api/projects/hidden').expect(404);

    const count = async (query: string) =>
      (await t.http.get(`/api/projects?${query}`).expect(200)).body.length;
    expect(await count('category=full-stack')).toBe(1);
    expect(await count('category=other')).toBe(0);
    expect(await count('featured=false')).toBe(0);

    const categories = await t.http.get('/api/categories').expect(200);
    expect(categories.body[0].projectCount).toBe(1);
    const all = await api.get('/api/admin/categories').expect(200);
    expect(all.body[0].projectCount).toBe(2);
  });

  it('renames a category and refuses duplicates', async () => {
    await api
      .patch(`/api/admin/categories/${categoryId}`)
      .send({ name: 'Web Apps' })
      .expect(200);
    await api
      .post('/api/admin/categories')
      .send({ name: 'Web Apps' })
      .expect(409);
    await api
      .patch(`/api/admin/categories/${missingId}`)
      .send({ name: 'X' })
      .expect(404);
  });

  it('deletes a category only when it is empty', async () => {
    const { body } = await addProject();
    const path = `/api/admin/categories/${categoryId}`;
    await api.delete(path).expect(409);
    await api.delete(`/api/admin/projects/${body.id}`).expect(204);
    await api.delete(path).expect(204);
    await api.delete(path).expect(404);
  });

  it('renames a company and refuses a name that is taken', async () => {
    const path = `/api/admin/companies/${companyId}`;
    await api
      .post('/api/admin/companies')
      .send({ name: ' exprovia ' })
      .expect(409);
    await api.post('/api/admin/companies').send({ name: 'CDSER' }).expect(201);
    await api.patch(path).send({ name: 'cdser' }).expect(409);
    // another spelling of its own name is fine
    await api.patch(path).send({ name: 'EXPROVIA' }).expect(200);
    await api
      .patch(`/api/admin/companies/${missingId}`)
      .send({ name: 'X' })
      .expect(404);

    const { body } = await api.get('/api/admin/companies').expect(200);
    expect(body).toEqual([
      { id: expect.any(String), name: 'CDSER', projectCount: 0 },
      { id: companyId, name: 'EXPROVIA', projectCount: 0 },
    ]);
  });

  it('deletes a company only when no project uses it', async () => {
    const { body } = await addProject({ companyId });
    const path = `/api/admin/companies/${companyId}`;
    await api.delete(path).expect(409);
    await api.delete(`/api/admin/projects/${body.id}`).expect(204);
    await api.delete(path).expect(204);
    await api.delete(path).expect(404);
  });
});
