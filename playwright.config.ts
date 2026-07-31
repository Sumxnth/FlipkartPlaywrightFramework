import { defineConfig, devices } from '@playwright/test';

export default defineConfig({

  
  timeout: 60000,
  fullyParallel: false,
  workers: 1, // for interview/demo stability, avoid parallel windows
  use: {
    baseURL: "https://automationexercise.com",
    headless: true, // CI needs headless — no display in GitHub Actions
    actionTimeout: 20000,
    navigationTimeout: 30000,
  },
  projects: [
    { name: 'setup', testMatch: /login\.setup\.ts/ },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
      dependencies: ['setup'],
    },
  ],
});