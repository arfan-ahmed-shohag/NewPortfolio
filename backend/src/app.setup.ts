import {
  type INestApplication,
  StandardSchemaValidationPipe,
} from '@nestjs/common';

/** Settings shared by the real app and the e2e tests. */
export function setupApp(app: INestApplication) {
  app.setGlobalPrefix('api');
  app.useGlobalPipes(new StandardSchemaValidationPipe());
}
