import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: 'tests',
  workers: 1,
  use: { baseURL: 'http://127.0.0.1:4179', channel: 'chrome' },
  webServer: {
    command: 'npm start',
    env: { HOST: '127.0.0.1', PORT: '4179', RSVP_DB_PATH: 'test-results/responses.sqlite' },
    url: 'http://127.0.0.1:4179',
    reuseExistingServer: false
  }
});
