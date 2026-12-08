import { defineConfig } from '@playwright/test';

const demoURL = 'http://127.0.0.1:4173';
const baseURL = process.env.BASE_URL || demoURL;

export default defineConfig({
  testDir: './tests',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    browserName: 'chromium',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  webServer: process.env.BASE_URL ? undefined : {
    command: 'node demo/server.mjs',
    url: demoURL,
    reuseExistingServer: false,
  },
});
