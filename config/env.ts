import fs from 'node:fs';
import path from 'node:path';

/**
 * Central place for every environment-dependent value (URLs, credentials, run flags).
 *
 * Pick the target environment with TEST_ENV (dev | qa | stage | prod, default: qa).
 * Loading order (a value that is already set is never overwritten):
 *   1. Real environment variables, e.g. credentials injected by Jenkins.
 *   2. `.env`: optional, gitignored, for local secrets/overrides.
 *   3. `.env.<TEST_ENV>`: committed, non-secret settings per environment.
 *
 * Never put credentials in `.env.dev` / `.env.qa` / `.env.stage` / `.env.prod`. They are committed to git.
 */
const SUPPORTED_ENVS = ['dev', 'qa', 'stage', 'prod'] as const;
type TestEnv = (typeof SUPPORTED_ENVS)[number];

const testEnv = (process.env.TEST_ENV ?? 'qa').toLowerCase() as TestEnv;
if (!SUPPORTED_ENVS.includes(testEnv)) {
  throw new Error(`Unknown TEST_ENV "${testEnv}". Use one of: ${SUPPORTED_ENVS.join(', ')}`);
}

const root = path.resolve(__dirname, '..');
for (const file of ['.env', `.env.${testEnv}`]) {
  const fullPath = path.join(root, file);
  if (fs.existsSync(fullPath)) {
    process.loadEnvFile(fullPath);
  }
}

const toBool = (value: string | undefined, fallback: boolean): boolean =>
  value === undefined ? fallback : ['true', '1', 'yes'].includes(value.toLowerCase());

export const ENV = {
  /** Which environment this run targets. */
  name: testEnv,

  /** Primary application under test. Keep the trailing slash so relative paths resolve under /opencart/. */
  baseUrl: process.env.BASE_URL ?? 'https://naveenautomationlabs.com/opencart/',

  headless: toBool(process.env.HEADLESS, true),
  retries: Number(process.env.RETRIES ?? 0),

  /** Application login. Supplied by Jenkins Credentials in CI, or by a local `.env`. */
  appUsername: process.env.APP_USERNAME ?? '',
  appPassword: process.env.APP_PASSWORD ?? '',

  /** Optional credentials for the FreeCRM demo. Tests that need them skip when they are not set. */
  crmUsername: process.env.CRM_USERNAME ?? '',
  crmPassword: process.env.CRM_PASSWORD ?? '',
} as const;
