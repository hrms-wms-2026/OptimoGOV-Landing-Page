import { expect, test } from '@playwright/test';

import { openPage } from './helpers';

/** One page for each layout. */
const LAYOUTS = [
  { name: 'home', path: '/' },
  { name: 'accessibility', path: '/accessibility.html' },
  { name: 'platform', path: '/platform.html' },
  { name: 'solutions', path: '/solutions.html' },
  { name: 'service-area', path: '/venue-space-management.html' },
  { name: 'solution', path: '/community-venues.html' },
  { name: 'why', path: '/why.html' },
  { name: 'security', path: '/security.html' },
  { name: 'resources', path: '/resources.html' },
  { name: 'story', path: '/story-cardinia.html' },
  { name: 'company', path: '/company.html' },
  { name: 'contact', path: '/contact.html' },
  { name: 'health-check', path: '/health-check.html' },
];

test.describe('approved look', () => {
  // Text is drawn slightly differently on other systems, so the pictures are for Linux and CI.
  test.skip(process.platform !== 'linux', 'The reference pictures were taken on Linux.');

  for (const { name, path } of LAYOUTS) {
    test(`${name} has not changed`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await openPage(page, path);
      // Photos would make the pictures very large. content.spec.ts checks that they load. The shade
      // over them goes too, because computers draw a long see-through gradient differently.
      await page.addStyleTag({
        content: `img { visibility: hidden !important; }
          .photo-card::before { background: #1d2530 !important; }`,
      });
      await page.evaluate(() => document.fonts.ready.then(() => undefined));
      await expect(page).toHaveScreenshot(`${name}.png`, {
        fullPage: true,
        maxDiffPixelRatio: 0.01,
      });
    });
  }
});
