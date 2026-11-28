import { defineConfig, devices } from '@playwright/test';
import { ENV } from './config/env';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  outputDir: './test-results',

  // Tests target public practice sites, so they run one file at a time to avoid rate limiting.
  fullyParallel: false,
  forbidOnly: isCI,
  retries: ENV.retries,
  // Capped locally too: several heavy practice pages at once overload the machine and the sites.
  workers: isCI ? 1 : 3,

  timeout: 35_000,
  expect: { timeout: 5_000 },

  // In CI each browser job writes a blob report; a final job merges them into one HTML report.
  reporter: isCI
    ? [['github'], ['list'], ['blob']]
    : [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: ENV.baseUrl,
    headless: ENV.headless,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',

    // Network guards: fail fast instead of hanging when a practice site is slow.
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
