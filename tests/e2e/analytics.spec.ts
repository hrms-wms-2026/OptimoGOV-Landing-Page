import { type Page, expect, test } from '@playwright/test';

/** Stands in for gtag.js: leaves the same cookies and sends one hit. */
const FAKE_GTAG = `
  document.cookie = '_ga=GA1.1.1.1; path=/; max-age=9999';
  document.cookie = '_ga_TEST123=GS1.1.1; path=/; max-age=9999';
  fetch('https://region1.google-analytics.com/g/collect', { method: 'POST', mode: 'no-cors' });
`;

const banner = (page: Page) => page.getByRole('region', { name: 'Cookie consent' });
const settingsLink = (page: Page) => page.getByRole('button', { name: 'Cookie settings' });
const cookieNames = async (page: Page) =>
  (await page.context().cookies()).map(({ name }) => name).sort();

/** Opens the site that has a measurement id, and lists the calls to Google. */
async function open(page: Page): Promise<string[]> {
  const calls: string[] = [];
  await page.route(/google/, async (route) => {
    calls.push(new URL(route.request().url()).hostname);
    await route.fulfill({ contentType: 'text/javascript', body: FAKE_GTAG });
  });
  await page.goto(String(test.info().config.metadata['analyticsSite']), {
    waitUntil: 'networkidle',
  });
  return calls;
}

test('Google is contacted only after Accept, and the security headers let it in', async ({
  page,
}) => {
  const calls = await open(page);
  await expect(banner(page)).toBeVisible();
  expect(calls).toEqual([]);
  await banner(page).getByRole('button', { name: 'Accept' }).click();
  await expect
    .poll(() => calls)
    .toEqual(['www.googletagmanager.com', 'region1.google-analytics.com']);
});

test('Cookie settings takes back an Accept', async ({ page }) => {
  const calls = await open(page);
  await banner(page).getByRole('button', { name: 'Accept' }).click();
  await expect.poll(() => cookieNames(page)).toEqual(['_ga', '_ga_TEST123']);
  await expect.poll(() => calls).toHaveLength(2);

  await settingsLink(page).click();
  const reloaded = page.waitForEvent('load');
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  await reloaded;
  await page.waitForLoadState('networkidle');
  await expect(banner(page)).toBeHidden();
  expect(await cookieNames(page)).toEqual([]);
  expect(calls).toHaveLength(2);
  expect(await page.evaluate(() => 'gtag' in window)).toBe(false);
});

test('Cookie settings turns a Reject into an Accept, with the keyboard', async ({ page }) => {
  const calls = await open(page);
  await banner(page).getByRole('button', { name: 'Reject' }).click();
  await expect(banner(page)).toBeHidden();
  expect(calls).toEqual([]);

  await settingsLink(page).focus();
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeFocused();
  await banner(page).getByRole('button', { name: 'Accept' }).focus();
  await page.keyboard.press('Enter');
  await expect(banner(page)).toBeHidden();
  await expect(settingsLink(page)).toBeFocused();
  await expect.poll(() => calls).toHaveLength(2);
});
