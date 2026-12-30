import { expect, test } from '@playwright/test';

import { PAGES, ROUTED_PAGES } from '../../src/content/page-registry';
import { CAPABILITIES, REQUIREMENTS } from '../../src/content/pages/platform';
import { SERVICE_AREAS } from '../../src/content/solutions/service-areas';
import { COUNCIL_STORIES } from '../../src/content/stories/council-stories';
import { openPage } from './helpers';

test('every link on every page leads somewhere', async ({ page, baseURL }) => {
  test.setTimeout(120_000);
  const known = PAGES.map((item) => item.path as string);
  const anchors = new Map<string, readonly string[]>();
  const links: { from: string; to: URL }[] = [];

  await page.route(/\.(webp|png|jpg|js|css|woff2)$/, (route) => route.abort());
  for (const { path } of ROUTED_PAGES) {
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    const found = await page.evaluate(() => ({
      ids: [...document.querySelectorAll('[id]')].map((item) => item.id),
      links: [...document.links].map((item) => item.href),
    }));
    anchors.set(path, found.ids);
    links.push(
      ...found.links
        .filter((link) => link.startsWith(baseURL ?? '') && !link.includes('/media/'))
        .map((link) => ({ from: path, to: new URL(link) })),
    );
  }

  const broken = links.filter(({ to }) => {
    const ids = anchors.get(to.pathname);
    const anchor = to.hash.slice(1);
    // #video opens the video instead of moving to a place on the page.
    return (
      !known.includes(to.pathname) || (ids && anchor && anchor !== 'video' && !ids.includes(anchor))
    );
  });
  expect(links.length).toBeGreaterThan(3000);
  expect([...new Set(broken.map(({ from, to }) => `${from} -> ${to.pathname}${to.hash}`))]).toEqual(
    [],
  );
});

test('photos and icons load on every page', async ({ page }) => {
  test.setTimeout(180_000);
  const failed: string[] = [];
  page.on('response', (response) => {
    if (response.status() >= 400) failed.push(response.url());
  });
  for (const { path } of ROUTED_PAGES.filter((item) => item.id !== 'not-found')) {
    await page.goto(path);
    await page.evaluate(async () => {
      const images = [...document.images].filter((image) => image.src);
      for (const image of images) image.loading = 'eager';
      await Promise.allSettled(images.map((image) => image.decode()));
    });
  }
  expect(failed).toEqual([]);
});

test.describe('platform page', () => {
  test('each capability opens in the window and focus goes back', async ({ page }) => {
    await openPage(page, '/platform.html');
    const dialog = page.getByRole('dialog');
    for (const [index, item] of CAPABILITIES.entries()) {
      const card = page.locator('app-capability-cards .cards button').nth(index);
      await card.click();
      await expect(dialog).toHaveAccessibleName(item.name);
      await page.keyboard.press('Escape');
      await expect(dialog).toBeHidden();
      await expect(card).toBeFocused();
    }
  });

  test('the scenario opens the right capability and the arrow keys go through them', async ({
    page,
  }) => {
    await openPage(page, '/platform.html');
    const dialog = page.getByRole('dialog');
    await page.locator('#scenario').getByRole('button', { name: 'Diaries & Workflows' }).click();
    await expect(dialog).toHaveAccessibleName('Diaries & Workflows');
    await page.keyboard.press('ArrowRight');
    await expect(dialog).toHaveAccessibleName('Customer & Officer Portals');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await expect(dialog).toHaveAccessibleName('Automation & AI');
    await dialog.getByRole('button', { name: 'Next: Diaries & Workflows' }).click();
    await expect(dialog).toHaveAccessibleName('Diaries & Workflows');
  });

  test('payment gateways follow the region', async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem('og-region', 'us'));
    await openPage(page, '/platform.html');
    await page.locator('app-capability-cards .cards button').nth(4).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByText('Worldpay')).toBeVisible();
    await expect(dialog.getByText('BPAY')).toHaveCount(0);
  });

  test('requirement tabs work with the keyboard', async ({ page }) => {
    await openPage(page, '/platform.html');
    const tabs = page.getByRole('tablist', { name: 'Non-functional requirements' });
    await tabs.getByRole('tab').first().focus();
    for (const item of REQUIREMENTS.slice(1)) {
      await page.keyboard.press('ArrowDown');
      await expect(page.getByRole('tabpanel', { name: item.name })).toBeVisible();
      await expect(tabs.getByRole('tab', { selected: true })).toBeFocused();
    }
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('tabpanel', { name: 'Security' })).toBeVisible();
  });
});

test.describe('resources page', () => {
  test('every story opens in the panel', async ({ page }) => {
    await openPage(page, '/resources.html');
    const panel = page.getByRole('dialog');
    for (const story of COUNCIL_STORIES) {
      const tab = page.getByRole('tab', { name: story.council });
      if (story.thumbnail) {
        await tab.click();
        await page.locator('.summary').getByRole('button', { name: 'Read the story' }).click();
      } else {
        await page.locator('.cards').getByRole('button', { name: story.council }).click();
      }
      await expect(panel).toHaveAccessibleName(story.council);
      const full = panel.getByRole('link', { name: 'Read the full story' });
      if (story.path) {
        await expect(full).toHaveAttribute('href', story.path);
      } else {
        await expect(full).toHaveCount(0);
      }
      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
    }
  });

  test('an address ending in #video opens the video', async ({ page }) => {
    // The video keeps the network busy, so this can't wait for it to go quiet.
    await page.goto('/resources.html#video');
    await expect(
      page.getByRole('dialog', { name: 'OptimoGov Ultimate platform video' }),
    ).toBeVisible();
  });
});

test('the jump links on the solutions page follow the visitor', async ({ page }) => {
  await openPage(page, '/solutions.html');
  const nav = page.getByRole('navigation', { name: 'Jump to a solution' });
  await expect(nav.getByRole('link')).toHaveCount(SERVICE_AREAS.length);
  await nav.getByRole('link', { name: 'Waste' }).click();
  await expect(page).toHaveURL('/solutions.html#waste');
  await expect(page.locator('article#waste')).toBeInViewport();
  await expect(nav.locator('a.current')).toHaveText('Waste');
});

test('questions open and close, and search engines get them too', async ({ page }) => {
  await openPage(page, '/why.html');
  const questions = page.locator('app-accordion details');
  await expect(questions.first()).toHaveAttribute('open', '');
  await questions.nth(1).locator('summary').click();
  await expect(questions.nth(1)).toHaveAttribute('open', '');
  const data = await page.locator('script[type="application/ld+json"]').allTextContents();
  const faq = data.map((text) => JSON.parse(text)).find((item) => item['@type'] === 'FAQPage');
  expect(faq.mainEntity).toHaveLength(await questions.count());
});

test('a page that was open during a release loads the new version', async ({ page }) => {
  await openPage(page, '/accessibility.html');
  await page.locator('app-footer a[href$="privacy.html"]').first().click();
  await expect(page).toHaveURL('/privacy.html');
  // The scripts of the old version are gone, but a full page load still works.
  let gone = 0;
  await page.route(/chunk-.*\.js/, (route) => {
    const old = page.url().endsWith('/privacy.html');
    gone += Number(old);
    return old ? route.abort() : route.continue();
  });
  await page
    .locator('app-footer a[href$="/security.html"], app-footer a[href="security.html"]')
    .first()
    .click();
  await expect(page).toHaveURL('/security.html');
  await expect(page.locator('h1')).toBeVisible();
  await expect(page.locator('app-root[ng-version]')).toBeAttached();
  expect(gone).toBeGreaterThan(0);
});
