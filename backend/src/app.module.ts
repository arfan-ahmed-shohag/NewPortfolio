import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { ProjectsModule } from './projects/projects.module.js';
import { PrismaModule } from './prisma/prisma.module.js';
import { ConfigModule } from '@nestjs/config';

const appKey = process.env.OBSERVE_APP_KEY;
const appSecret = process.env.OBSERVE_APP_SECRET;

// Observe runs a background worker thread. Only start it when real keys are
// set, so serverless deploys (Vercel) don't crash on the placeholder setup.
// Run `npx @nestjs/observe link` (https://observe.nestjs.com) to get the keys.
export const observeEnabled = Boolean(appKey && appSecret);

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ProjectsModule, 
    PrismaModule
  ],
})
export class AppModule { }