import { defineConfig, devices } from '@playwright/test';

const port = Number(process.env['E2E_PORT'] ?? 4310);
/** Where the test mail server takes mail, and lists what arrived. See tests/mail-server.ts. */
const mailPort = port + 1;
const mailListPort = port + 2;
/** The same site with a measurement id, for tests/e2e/analytics.spec.ts. */
const analyticsPort = port + 3;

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
  metadata: {
    mailList: `http://127.0.0.1:${mailListPort}`,
    analyticsSite: `http://localhost:${analyticsPort}`,
  },
  webServer: [
    {
      command: `node tests/mail-server.ts ${mailPort} ${mailListPort}`,
      url: `http://127.0.0.1:${mailListPort}`,
    },
    {
      command: 'node dist/optimo-landing/server/server.mjs',
      url: `http://localhost:${port}/api/health`,
      // Every mail setting is given, because one that is missing could come from a real .env file.
      env: {
        NODE_ENV: 'production',
        PORT: String(port),
        PUBLIC_ORIGIN: '',
        TRUST_PROXY: '',
        GA_MEASUREMENT_ID: '',
        FORMS_MODE: 'smtp',
        SMTP_HOST: '127.0.0.1',
        SMTP_PORT: String(mailPort),
        SMTP_SECURE: 'false',
        SMTP_REQUIRE_TLS: 'false',
        SMTP_AUTH_MODE: 'none',
        SMTP_USER: '',
        SMTP_PASS: '',
        MAIL_FROM: 'website@example.com',
        MAIL_TO: 'enquiry@optimogov.com',
      },
    },
    {
      command: 'node dist/optimo-landing/server/server.mjs',
      url: `http://localhost:${analyticsPort}/api/health`,
      env: {
        NODE_ENV: 'development',
        PORT: String(analyticsPort),
        PUBLIC_ORIGIN: '',
        TRUST_PROXY: '',
        GA_MEASUREMENT_ID: 'G-TEST123',
        FORMS_MODE: 'mock',
      },
    },
  ],
});
