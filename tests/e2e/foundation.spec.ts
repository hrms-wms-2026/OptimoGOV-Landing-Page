import { expect, test } from '@playwright/test';

import { PAGES, ROUTED_PAGES } from '../../src/content/page-registry';

const live = ROUTED_PAGES.filter((page) => page.id !== 'not-found');
const planned = PAGES.filter((page) => !ROUTED_PAGES.some((routed) => routed.id === page.id));

test('health and pages come from one address', async ({ request }) => {
  const health = await request.get('/api/health');
  expect(await health.json()).toEqual({ status: 'ok' });
  expect((await request.get('/')).headers()['content-type']).toContain('text/html');
});

for (const page of live) {
  test(`${page.path} is real HTML before any script runs`, async ({ browser, baseURL }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
    const tab = await context.newPage();
    const response = await tab.goto(page.path);
    expect(response?.status()).toBe(200);
    await expect(tab).toHaveTitle(page.title);
    await expect(tab.locator('h1')).toBeVisible();
    await context.close();
  });

  test(`${page.path} starts cleanly and fits the screen`, async ({ page: tab }) => {
    const problems: string[] = [];
    tab.on('console', (message) => {
      if (message.type() === 'error' || message.type() === 'warning') problems.push(message.text());
    });
    tab.on('pageerror', (error) => problems.push(error.message));
    tab.on('requestfailed', (request) => problems.push(request.url()));
    await tab.goto(page.path, { waitUntil: 'networkidle' });
    await expect(tab.locator('app-root[ng-version]')).toBeAttached();
    const { scrollWidth, clientWidth } = await tab.evaluate(() => document.documentElement);
    expect(scrollWidth).toBe(clientWidth);
    expect(problems).toEqual([]);
  });
}

test('pages that are not built yet and unknown addresses are true 404s', async ({ request }) => {
  for (const path of [...planned.map((page) => page.path), '/nope', '/404.html']) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(404);
    expect(await response.text()).toContain('has moved or gone.');
  }
});

test('the 404 page works for a visitor', async ({ page }) => {
  await page.goto('/nope');
  await expect(page.locator('h1')).toHaveText('This page has moved or gone.');
  await page.getByRole('link', { name: 'Home', exact: true }).click();
  await expect(page).toHaveURL('/');
  await expect(page).toHaveTitle(/platform for council bookings/);
});

test('the skip link moves to the content without leaving the page', async ({ page }) => {
  await page.goto('/accessibility.html', { waitUntil: 'networkidle' });
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  await expect(page).toHaveURL('/accessibility.html');
});
