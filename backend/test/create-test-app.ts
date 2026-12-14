import type { INestApplication } from '@nestjs/common';
import { PasswordHasher } from '@nestjs/authentication';
import { Test } from '@nestjs/testing';
import request from 'supertest';
import type { App } from 'supertest/types.js';
import { AppModule } from '../src/app.module.js';
import { setupApp } from '../src/app.setup.js';
import { PrismaService } from '../src/prisma/prisma.service.js';

export const admin = {
  email: 'admin@example.test',
  password: 'correct horse battery',
};

/** The real app on an empty database, with one admin. */
export async function createTestApp() {
  const hasher = new PasswordHasher({ logN: 10 });
  const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
    .overrideProvider(PasswordHasher)
    .useValue(hasher)
    .compile();
  const app: INestApplication<App> = moduleRef.createNestApplication();
  setupApp(app);
  await app.init();

  const prisma = app.get(PrismaService);
  await prisma.project.deleteMany();
  await prisma.category.deleteMany();
  await prisma.company.deleteMany();
  await prisma.technology.deleteMany();
  await prisma.user.deleteMany();
  await prisma.user.create({
    data: {
      email: admin.email,
      name: 'Admin',
      password: await hasher.hash(admin.password),
    },
  });

  return { app, prisma, http: request(app.getHttpServer()) };
}

/** Requests sent with the admin's token. */
export async function signedIn(app: INestApplication<App>) {
  const { body } = await request(app.getHttpServer())
    .post('/api/auth/login')
    .send(admin)
    .expect(200);
  return request
    .agent(app.getHttpServer())
    .set('authorization', `Bearer ${body.accessToken}`);
}
