import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

const selectedBrowser = process.env.BROWSER ?? 'chromium';

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  expect: { timeout: 8_000 },
  fullyParallel: true,
  retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { open: 'never' }],
    ['junit', { outputFile: 'test-results/junit.xml' }]
  ],
  use: {
    baseURL: env.baseUrl,
    headless: true,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 10_000,
    navigationTimeout: 15_000,
  },
  projects: [
    selectedBrowser === 'firefox'
      ? { name: 'firefox', use: { ...devices['Desktop Firefox'] } }
      : selectedBrowser === 'webkit'
        ? { name: 'webkit', use: { ...devices['Desktop Safari'] } }
        : { name: 'chromium', use: { ...devices['Desktop Chrome'] } }
  ],
});
