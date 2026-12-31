import { defineConfig, devices } from '@playwright/test';

const url = 'http://localhost:4173';

export default defineConfig({
  testDir: 'e2e',
  testMatch: process.env.SHOTS ? 'screens.spec.ts' : 'savings-plan.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  use: { baseURL: url, trace: 'retain-on-failure' },
  webServer: {
    command: 'pnpm build && pnpm preview --port 4173 --strictPort',
    url,
    reuseExistingServer: false,
  },
  projects: [
    {
      name: 'desktop',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1440, height: 785 },
        deviceScaleFactor: 2,
      },
    },
    {
      name: 'mobile',
      use: { ...devices['iPhone 13'], viewport: { width: 360, height: 780 }, deviceScaleFactor: 2 },
    },
  ],
});
