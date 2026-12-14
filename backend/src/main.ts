import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { setupApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  setupApp(app);
  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? 3000);
}
// No top-level await: Vercel captures app.listen() inside bootstrap() and the
// promise never settles there, so awaiting it would hang the function.
void bootstrap();
