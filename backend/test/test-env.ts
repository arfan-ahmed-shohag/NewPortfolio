/**
 * The e2e tests empty their database, so they only ever run against a local
 * one made for them. `.env` is not used: it may point at a real database.
 */
const url =
  process.env.TEST_DATABASE_URL ??
  'postgresql://portfolio:portfolio@localhost:5435/portfolio_test';

const { hostname, pathname } = new URL(url);
if (
  !['localhost', '127.0.0.1'].includes(hostname) ||
  !pathname.endsWith('_test')
) {
  throw new Error(
    'TEST_DATABASE_URL must be a local database whose name ends in "_test"',
  );
}

export const testEnv = {
  DATABASE_URL: url,
  JWT_SECRET: 'only-for-tests-0123456789-0123456789',
  // Required at startup. Not a real key: the tests never call OpenRouter.
  OPENROUTER_API_KEY: 'only-for-tests',
  OPENROUTER_CHAT_MODEL: 'only-for-tests',
  OPENROUTER_EMBEDDING_MODEL: 'only-for-tests',
};
