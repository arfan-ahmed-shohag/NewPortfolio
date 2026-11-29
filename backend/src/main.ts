import { NestFactory } from '@nestjs/core';
import {
  AppModule,
  ObserveInstrument,
  observeEnabled,
} from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(
    AppModule,
    observeEnabled ? { instrument: ObserveInstrument } : {},
  );
  await app.listen(process.env.PORT ?? 3000);
}
// No top-level await: Vercel captures app.listen() inside bootstrap() and the
// promise never settles there, so awaiting it would hang the function.
void bootstrap();
