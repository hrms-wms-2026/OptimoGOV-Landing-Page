import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env['E2E_PORT'] ?? 4310);

/** Runs against the production build, so run "npm run build" first. */
export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: Boolean(process.env['CI']),
  reporter: process.env['CI'] ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'retain-on-failure',
    // Without this, text is a little wider or narrower on each Linux version, and the stored
    // pictures would only match the computer that took them.
    launchOptions: { args: ['--font-render-hinting=none'] },
  },
  projects: [
    { name: 'desktop', use: devices['Desktop Chrome'] },
    { name: 'mobile', use: devices['Pixel 7'] },
  ],
  webServer: {
    command: 'node dist/optimo-landing/server/server.mjs',
    url: `http://localhost:${port}/api/health`,
    env: { NODE_ENV: 'production', PORT: String(port) },
  },
});
