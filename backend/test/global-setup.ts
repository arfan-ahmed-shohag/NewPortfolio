import { execSync } from 'node:child_process';
import { testEnv } from './test-env.js';

/** Creates the test database when it's missing and brings it up to date. */
export default function setup() {
  execSync('pnpm exec prisma migrate deploy', {
    env: { ...process.env, ...testEnv },
    stdio: 'pipe',
  });
}
