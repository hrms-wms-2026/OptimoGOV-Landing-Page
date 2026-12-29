import { type Page, expect, test } from '@playwright/test';

import { MENUS } from '../../src/content/navigation';
import { PAGES } from '../../src/content/page-registry';
import { SERVICE_AREAS } from '../../src/content/solutions/service-areas';

const isPhone = () => test.info().project.name === 'mobile';

/** Opens home with the cookie question answered, once the page is interactive. */
async function openHome(page: Page, path = '/') {
  await page.addInitScript(() => localStorage.setItem('og-consent', 'no'));
  await page.goto(path, { waitUntil: 'networkidle' });
}

test.describe('menus', () => {
  test('open, close and give focus back on a computer', async ({ page }) => {
    test.skip(isPhone(), 'Phones have their own menu.');
    await openHome(page);

    for (const menu of MENUS) {
      const button = page.locator(`#menu-button-${menu.id}`);
      const panel = page.locator(`#menu-${menu.id}`);
      await button.click();
      await expect(panel).toBeVisible();
      await expect(button).toHaveAttribute('aria-expanded', 'true');
      await expect(page.locator('app-mega-menu .panel.open')).toHaveCount(1);
      await expect(panel.locator('.link')).toHaveCount(menu.links.length);
      await expect(panel).toBeInViewport({ ratio: 1 });
      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
      await expect(button).toBeFocused();
    }

    await page.locator('#menu-button-why').click();
    await page.mouse.click(5, 500);
    await expect(page.locator('#menu-why')).toBeHidden();
  });

  test('close when the keyboard moves on', async ({ page }) => {
    test.skip(isPhone(), 'Phones have their own menu.');
    await openHome(page);
    await page.locator('#menu-button-company').focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#menu-company')).toBeVisible();
    await page.locator('app-region-selector .toggle').focus();
    await expect(page.locator('#menu-company')).toBeHidden();
  });

  test('the phone menu opens and closes', async ({ page }) => {
    test.skip(!isPhone(), 'Computers have the wide menus.');
    await openHome(page);
    const menu = page.locator('#mobile-menu');
    await page.getByRole('button', { name: 'Open menu' }).tap();
    await expect(menu).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
    await expect(page.getByRole('button', { name: 'Open menu' })).toBeFocused();
    await page.getByRole('button', { name: 'Open menu' }).tap();
    await menu.getByRole('link', { name: 'Contact', exact: true }).tap();
    await expect(page).toHaveURL('/contact.html');
    await expect(menu).toBeHidden();
  });
});

test('every link on the page leads to a page in the registry', async ({ page, baseURL }) => {
  await openHome(page);
  const links = await page
    .locator('a[href]')
    .evaluateAll((items) => items.map((item) => (item as HTMLAnchorElement).href));
  const known = PAGES.map((item) => item.path as string);
  const unknown = links
    .filter((link) => link.startsWith(baseURL ?? ''))
    .map((link) => new URL(link).pathname)
    .filter((path) => !known.includes(path));
  expect(links.length).toBeGreaterThan(60);
  expect(unknown).toEqual([]);
});

test.describe('service areas', () => {
  test('each card opens its own panel and gets focus back', async ({ page }) => {
    await openHome(page);
    const panel = page.getByRole('dialog');
    for (const area of SERVICE_AREAS) {
      const card = page.locator(`button#${area.id}`);
      await card.click();
      await expect(panel).toBeVisible();
      await expect(panel).toHaveAccessibleName(area.name);
      await expect(panel.locator('li')).toHaveCount(area.solutions.length);
      await expect(panel.getByRole('link', { name: `Explore more ${area.name}` })).toHaveAttribute(
        'href',
        area.path,
      );
      await page.keyboard.press('Escape');
      await expect(panel).toBeHidden();
      await expect(card).toBeFocused();
    }
  });

  test('the panel closes from its button and from outside', async ({ page }) => {
    await openHome(page);
    const panel = page.getByRole('dialog');
    await page.locator('#waste').click();
    await panel.getByRole('button', { name: 'Close' }).click();
    await expect(panel).toBeHidden();
    await page.locator('#waste').click();
    await expect(panel).toBeVisible();
    await page.mouse.click(4, 300);
    await expect(panel).toBeHidden();
  });

  test('an address with a service area opens it', async ({ page }) => {
    await openHome(page, '/#events');
    await expect(page.getByRole('dialog')).toHaveAccessibleName('Event Management');
  });

  test('the main button moves to the section', async ({ page }) => {
    await openHome(page);
    await page.getByRole('link', { name: 'Explore your service areas' }).click();
    await expect(page.locator('#solutions')).toBeFocused();
    await expect(page.getByRole('heading', { name: 'Choose your service area' })).toBeInViewport();
  });
});

test.describe('hero photos', () => {
  const current = (page: Page) => page.locator('app-hero .photos img.current');

  test('change every six seconds until paused', async ({ page }) => {
    await page.clock.install();
    await page.addInitScript(() => localStorage.setItem('og-consent', 'no'));
    await page.goto('/');
    const pause = page.getByRole('button', { name: 'Pause background images' });
    await expect(current(page)).toHaveAttribute('src', /hero-venues/);
    // The second photo is requested once the slideshow is running.
    await expect(page.locator('app-hero .photos img[src]')).toHaveCount(2);
    await page.clock.runFor(6000);
    await expect(current(page)).toHaveAttribute('src', /hero-events/);
    await pause.click();
    await page.clock.runFor(20_000);
    await expect(current(page)).toHaveAttribute('src', /hero-events/);
    await page.getByRole('button', { name: 'Play background images' }).click();
    await page.clock.runFor(6000);
    await expect(current(page)).toHaveAttribute('src', /hero-tickets/);
  });

  test('stay still for visitors who prefer less motion', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await openHome(page);
    await expect(page.getByRole('button', { name: 'Pause background images' })).toBeHidden();
    await expect(page.locator('app-hero .photos img[src]')).toHaveCount(1);
  });
});

test('the video is only fetched when a visitor opens it', async ({ page }) => {
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));
  await openHome(page);
  await page.mouse.wheel(0, 4000);
  expect(requests.filter((url) => url.includes('/media/'))).toEqual([]);

  const button = page.getByRole('button', { name: 'Watch the overview' });
  await button.click();
  const dialog = page.getByRole('dialog', { name: 'OptimoGov Ultimate platform video' });
  await expect(dialog.locator('video')).toHaveAttribute('controls', '');
  await expect.poll(() => requests.some((url) => url.endsWith('.mp4'))).toBe(true);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(page.locator('video')).toHaveCount(0);
  await expect(button).toBeFocused();
});

test('the brochure and video can be downloaded', async ({ request }) => {
  const brochure = await request.get('/media/optimogov-platform-overview.pdf');
  expect(brochure.headers()['content-type']).toBe('application/pdf');
  expect((await brochure.body()).subarray(0, 5).toString()).toBe('%PDF-');
  const video = await request.get('/media/optimogov-platform-explainer.mp4', {
    headers: { Range: 'bytes=0-99' },
  });
  expect(video.status()).toBe(206);
});

test('changing region keeps the address, changes the wording and is remembered', async ({
  page,
}) => {
  await openHome(page);
  const heading = page.getByRole('heading', { level: 2 });
  const phone = page.locator('app-cta-panel a[href^="tel:"]');
  await expect(phone).toHaveAttribute('href', 'tel:+61390154566');

  await page.getByRole('button', { name: 'Choose region' }).click();
  await page
    .locator('#region-list')
    .getByRole('button', { name: /United States/ })
    .click();
  await expect(heading.filter({ hasText: 'Why municipalities choose OptimoGov' })).toHaveCount(1);
  await expect(page).toHaveTitle(
    'OptimoGov | The platform for municipality reservations, events and services',
  );
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-US');
  await expect(phone).toHaveCount(0);
  await expect(page).toHaveURL('/');

  await page.reload({ waitUntil: 'networkidle' });
  await expect(heading.filter({ hasText: 'Why municipalities choose OptimoGov' })).toHaveCount(1);

  await page
    .locator('app-footer')
    .getByRole('button', { name: /Australia/ })
    .click();
  await expect(heading.filter({ hasText: 'Why councils choose OptimoGov' })).toHaveCount(1);
  await expect(page).toHaveTitle(
    'OptimoGov | The platform for council bookings, events and services',
  );
  await expect(phone).toHaveCount(1);
});

test('the region list works with the arrow keys', async ({ page }) => {
  await openHome(page);
  const toggle = page.getByRole('button', { name: 'Choose region' });
  await toggle.focus();
  await page.keyboard.press('ArrowDown');
  const options = page.locator('#region-list button');
  await expect(options.nth(0)).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(options.nth(1)).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(toggle).toBeFocused();
  await expect(toggle).toContainText('UK/IRE');
});

for (const answer of ['Accept', 'Reject']) {
  test(`cookies: ${answer} is remembered and contacts nobody without an id`, async ({ page }) => {
    const outside: string[] = [];
    page.on('request', (request) => {
      if (!request.url().startsWith('http://localhost')) outside.push(request.url());
    });
    await page.goto('/');
    const banner = page.getByRole('region', { name: 'Cookie consent' });
    await banner.getByRole('button', { name: answer }).click();
    await expect(banner).toBeHidden();
    await page.reload({ waitUntil: 'networkidle' });
    await expect(banner).toBeHidden();
    expect(outside).toEqual([]);
  });
}

test('all content can be read without scripts', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL });
  const page = await context.newPage();
  await page.goto('/');
  for (const heading of await page.locator('main h2').all()) {
    await expect(heading).toBeVisible();
    await expect(heading).toHaveCSS('opacity', '1');
  }
  await expect(page.locator('main h2')).toHaveCount(7);
  await expect(page.locator('app-footer a').first()).toBeVisible();
  await context.close();
});

test.describe('approved look', () => {
  // Text is drawn slightly differently on other systems, so the pictures are for Linux and CI.
  test.skip(process.platform !== 'linux', 'The reference pictures were taken on Linux.');

  for (const path of ['/', '/accessibility.html']) {
    test(`${path} has not changed`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await openHome(page, path);
      await page.evaluate(async () => {
        const images = [...document.images].filter((image) => image.src);
        for (const image of images) image.loading = 'eager';
        await Promise.all(images.map((image) => image.decode()));
      });
      const name = path === '/' ? 'home.png' : 'accessibility.png';
      await expect(page).toHaveScreenshot(name, { fullPage: true, maxDiffPixelRatio: 0.01 });
    });
  }
});
