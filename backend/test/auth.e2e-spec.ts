import { admin, createTestApp } from './create-test-app.js';

type TestApp = Awaited<ReturnType<typeof createTestApp>>;

describe('auth', () => {
  let t: TestApp;

  beforeAll(async () => {
    t = await createTestApp();
  });
  afterAll(() => t.app.close());

  it('signs in and reads the user back', async () => {
    const { body } = await t.http
      .post('/api/auth/login')
      .send({ ...admin, email: ' Admin@Example.test ' })
      .expect(200);
    expect(body.user).toEqual({
      id: expect.any(String),
      email: admin.email,
      name: 'Admin',
      role: 'ADMIN',
    });

    const me = await t.http
      .get('/api/auth/me')
      .auth(body.accessToken, { type: 'bearer' })
      .expect(200);
    expect(me.body).toEqual(body.user);
  });

  it('answers a wrong password and an unknown email alike', async () => {
    const wrong = await t.http
      .post('/api/auth/login')
      .send({ ...admin, password: 'nope' })
      .expect(401);
    const unknown = await t.http
      .post('/api/auth/login')
      .send({ ...admin, email: 'no@one.test' })
      .expect(401);
    expect(unknown.body).toEqual(wrong.body);
  });

  it.each([
    ['get', '/api/auth/me'],
    ['get', '/api/admin/projects'],
    ['post', '/api/admin/projects'],
    ['get', '/api/admin/projects/technologies'],
    ['get', '/api/admin/companies'],
    ['post', '/api/admin/companies'],
    ['get', '/api/admin/categories'],
    ['post', '/api/admin/categories'],
  ] as const)('refuses %s %s without a token', async (method, path) => {
    await t.http[method](path).expect(401);
  });

  it('refuses the token of a deleted user', async () => {
    const { body } = await t.http
      .post('/api/auth/login')
      .send(admin)
      .expect(200);
    await t.prisma.user.deleteMany();
    await t.http
      .get('/api/auth/me')
      .auth(body.accessToken, { type: 'bearer' })
      .expect(401);
  });

  it('limits login attempts', async () => {
    const statuses: number[] = [];
    for (let i = 0; i < 11; i++) {
      const { status } = await t.http.post('/api/auth/login').send(admin);
      statuses.push(status);
    }
    expect(statuses.at(-1)).toBe(429);
  });
});
