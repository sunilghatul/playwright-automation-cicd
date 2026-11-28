import fs from 'node:fs';
import path from 'node:path';

/**
 * Central place for every environment-dependent value (URLs, credentials, run flags).
 *
 * Values are read from process.env. For local runs, put them in a `.env` file
 * at the project root (see `.env.example`); in CI, set them as GitHub Secrets.
 */
const envFile = path.resolve(__dirname, '..', '.env');
if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

const toBool = (value: string | undefined, fallback: boolean): boolean =>
  value === undefined ? fallback : ['true', '1', 'yes'].includes(value.toLowerCase());

export const ENV = {
  /** Primary application under test. Keep the trailing slash so relative paths resolve under /opencart/. */
  baseUrl: process.env.BASE_URL ?? 'https://naveenautomationlabs.com/opencart/',

  headless: toBool(process.env.HEADLESS, true),
  retries: Number(process.env.RETRIES ?? 0),

  /** Optional credentials for the FreeCRM demo. Tests that need them skip when they are not set. */
  crmUsername: process.env.CRM_USERNAME ?? '',
  crmPassword: process.env.CRM_PASSWORD ?? '',
} as const;
