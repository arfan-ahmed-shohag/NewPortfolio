import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

const appKey = process.env.OBSERVE_APP_KEY;
const appSecret = process.env.OBSERVE_APP_SECRET;

// Observe runs a background worker thread. Only start it when real keys are
// set, so serverless deploys (Vercel) don't crash on the placeholder setup.
// Run `npx @nestjs/observe link` (https://observe.nestjs.com) to get the keys.
export const observeEnabled = Boolean(appKey && appSecret);

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: observeEnabled
    ? [
        ObserveModule.forRoot({
          appKey: appKey!,
          appSecret: appSecret!,
          serviceId: 'backend',
        }),
      ]
    : [],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
