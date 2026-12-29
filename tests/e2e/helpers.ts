import type { Page } from '@playwright/test';

/** Opens a page with the cookie question answered, once it is interactive. */
export async function openPage(page: Page, path = '/') {
  await page.addInitScript(() => localStorage.setItem('og-consent', 'no'));
  await page.goto(path, { waitUntil: 'networkidle' });
}
