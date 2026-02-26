import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  timeout: 60000,
  globalTimeout: 60000,
  testDir: './tests',
  use: {
    //browserName: 'chromium',
    headless: false,
    launchOptions: {
      slowMo: 600,
    }
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
  ]
});