import { defineConfig } from '@playwright/test';

const baseURL = 'http://127.0.0.1:8799';
export default defineConfig({
  testDir: './tests',
  workers: 2,
  retries: 0,
  outputDir: './output/playwright/results',
  use: { baseURL, browserName: 'chromium', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run preview -- --port 8799',
    url: baseURL,
    reuseExistingServer: false,
  },
});
