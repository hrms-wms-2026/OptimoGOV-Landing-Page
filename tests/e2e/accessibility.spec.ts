import { AxeBuilder } from '@axe-core/playwright';
import { type Page, expect, test } from '@playwright/test';

import { ROUTED_PAGES } from '../../src/content/page-registry';
import { openPage } from './helpers';

const RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/**
 * Greys on white in the approved design that are lighter than WCAG asks for. The design owner has to
 * decide on them (A1 in docs/risk-log.md). Any other faint text still fails.
 */
const APPROVED_GREYS = ['#858d97', '#8a929b', '#9aa1a9', '#a2a9b1'];

async function problems(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(RULES).analyze();
  return violations.flatMap(({ id, nodes }) =>
    nodes
      .filter(({ any }) => {
        const { fgColor, bgColor } = (any[0]?.data ?? {}) as Record<string, unknown>;
        const approved = bgColor === '#ffffff' && APPROVED_GREYS.includes(String(fgColor));
        return id !== 'color-contrast' || !approved;
      })
      .map(({ target }) => `${id}: ${target}`),
  );
}

test.use({ contextOptions: { reducedMotion: 'reduce' } });

for (const { path } of ROUTED_PAGES) {
  test(`${path} has no accessibility problems`, async ({ page }) => {
    await openPage(page, path === '/404.html' ? '/nope' : path);
    expect(await problems(page)).toEqual([]);
  });
}

test.describe('opened parts have no accessibility problems', () => {
  test('service panel', async ({ page }) => {
    await openPage(page, '/');
    await page.locator('app-service-areas button').first().click();
    await expect(page.getByRole('dialog')).toBeVisible();
    expect(await problems(page)).toEqual([]);
  });

  test('menu', async ({ page, isMobile }) => {
    await openPage(page, '/platform.html');
    const button = isMobile ? 'Open menu' : 'Solutions';
    await page.locator('app-header').getByRole('button', { name: button }).click();
    expect(await problems(page)).toEqual([]);
  });

  test('cookie settings', async ({ page }) => {
    await openPage(page, '/privacy.html');
    await page.getByRole('button', { name: 'Cookie settings' }).click();
    await expect(page.getByRole('region', { name: 'Cookie consent' })).toBeFocused();
    expect(await problems(page)).toEqual([]);
  });

  test('form errors', async ({ page }) => {
    await openPage(page, '/contact.html');
    await page.getByRole('button', { name: 'Request my demo' }).click();
    await expect(page.getByLabel('First name')).toBeFocused();
    expect(await problems(page)).toEqual([]);
  });

  test('Health Check questions', async ({ page }) => {
    await openPage(page, '/health-check.html?council=Example&start=1');
    await page.getByLabel('Community halls and centres').check();
    expect(await problems(page)).toEqual([]);
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByRole('button', { name: 'Back' })).toBeVisible();
    expect(await problems(page)).toEqual([]);
  });
});
