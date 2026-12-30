import { defineConfig, devices } from '@playwright/test';

// The tests run against the exported site in ./out, so build first: npm run build
export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: 'list',
  use: { baseURL: 'http://localhost:4173' },
  projects: [
    { name: 'phone', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'node scripts/serve.mjs',
    url: 'http://localhost:4173/hr/',
    reuseExistingServer: !process.env.CI,
  },
});
