import { defineConfig, devices } from '@playwright/test';

/**
 * Smoke tests for the critical journeys (task M4·17), run against a real
 * production build rather than the dev server: the dev server compiles on
 * demand and differs from what Vercel serves (redirects, prerendering,
 * minified CSS), and the point of a smoke test is to check what ships.
 *
 * Four projects: the smallest supported width (320px) and desktop, each in
 * light and dark, because layout and theme are where a static page breaks.
 * Chromium only; the site uses nothing engine-specific.
 *
 * First run on a new machine: `npx playwright install chromium`.
 *
 * `BASE_URL=https://www.gautamgoklani.com npm run test:e2e` runs the same suite
 * against a deployed site instead (the post-deploy smoke run) and starts no
 * local server.
 */
const PORT = 3200;
const BASE_URL = process.env.BASE_URL;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: BASE_URL ?? `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop-light', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, colorScheme: 'light' } },
    { name: 'desktop-dark', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 }, colorScheme: 'dark' } },
    { name: 'mobile-light', use: { ...devices['Desktop Chrome'], viewport: { width: 320, height: 720 }, colorScheme: 'light', hasTouch: true } },
    { name: 'mobile-dark', use: { ...devices['Desktop Chrome'], viewport: { width: 320, height: 720 }, colorScheme: 'dark', hasTouch: true } },
  ],
  webServer: BASE_URL
    ? undefined
    : {
        command: `npm run build && npm start -- -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        // A cold production build takes about a minute.
        timeout: 240_000,
        reuseExistingServer: true,
      },
});
