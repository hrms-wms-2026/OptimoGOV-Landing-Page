import { readFile } from 'node:fs/promises';

import { type Page, expect, test } from '@playwright/test';

import { emailsAbout, openPage, uniqueName } from './helpers';

const accepted = { json: { ok: true, requestId: 'test' } };

async function start(page: Page, services: readonly string[]) {
  await openPage(page, '/health-check.html');
  await page.getByLabel('Your council').fill('Example Council');
  await page.getByRole('button', { name: 'Start the Health Check' }).first().click();
  await expect(
    page.getByRole('heading', { name: 'Which services do you look after?' }),
  ).toBeFocused();
  for (const service of services) {
    await page.getByLabel(service).check();
  }
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page.getByRole('button', { name: 'Back' })).toBeVisible();
}

const question = (page: Page) => page.locator('#hc-question');

/** Answers with the keyboard, one letter for each question. */
async function answer(page: Page, letters: string) {
  for (const letter of letters) {
    const asked = await question(page).textContent();
    await page.keyboard.press(letter);
    await expect(question(page).filter({ hasText: asked ?? '' })).toHaveCount(0);
  }
}

async function fillReport(page: Page) {
  await page.getByLabel('First name').fill('Sam');
  await page.getByLabel('Last name').fill('Lee');
  await page.getByLabel('Work email').fill('sam@example.gov.au');
  await page.getByLabel('OptimoGov can email me').check();
}

test('asks for the council first', async ({ page }) => {
  await openPage(page, '/health-check.html');
  await page.getByRole('button', { name: 'Start the Health Check' }).last().click();
  await expect(page.getByRole('alert')).toHaveText("Please enter your council's name to start.");
  await expect(page.getByLabel('Your council')).toBeFocused();
  await page.getByLabel('Your council').fill('E');
  await expect(page.getByRole('alert')).toHaveCount(0);
});

test('an address can fill in the council and start', async ({ page }) => {
  await openPage(page, '/health-check.html?council=Example%20Council&start=1');
  await expect(
    page.getByRole('heading', { name: 'Which services do you look after?' }),
  ).toBeVisible();
  await expect(page.getByLabel('Your council')).toHaveValue('Example Council');
  await expect(page.getByRole('button', { name: 'Continue' })).toBeDisabled();
});

test('goes from the questions to a result', async ({ page }) => {
  await start(page, ['Sports grounds and courts', 'Events on council land']);
  await expect(page.getByText('Question 2 of 10')).toBeVisible();

  // A second click straight away must not skip the next question.
  const best = page.getByRole('button', { name: 'They see live availability online' });
  await best.dblclick();
  await expect(question(page)).toHaveText('How do people make a booking?');
  await page.getByRole('button', { name: 'Back' }).click();
  await expect(best).toHaveAttribute('aria-pressed', 'true');

  await answer(page, 'aAAAA4DA');
  await expect(page.getByText('How do bookings reach finance')).toBeVisible();
  await page.keyboard.press('a');

  await expect(page.getByRole('img', { name: 'Score 78 out of 100' })).toBeVisible();
  await expect(page.getByText('Well on the way')).toBeVisible();
  await expect(page.locator('app-results ol li')).toHaveCount(2);
  await expect(page.locator('app-results .peer')).toHaveCount(2);
  await expect(page.locator('app-results .ring b')).toHaveText('78');

  await page.getByRole('button', { name: 'Start again' }).click();
  await expect(page.getByLabel('Events on council land')).toBeChecked();
});

test('the report asks for proper details', async ({ page }) => {
  await start(page, ['Courses, classes and programs']);
  await answer(page, 'AAAA');
  const problem = page.locator('app-report-form [role=alert]');
  const download = page.getByRole('button', { name: 'Download my report' });
  await download.click();
  await expect(problem).toHaveText('Please add your name, work email and council.');
  await expect(page.getByLabel('Council', { exact: true })).toHaveValue('Example Council');
  await fillReport(page);
  await page.getByLabel('Work email').fill('sam@example');
  await download.click();
  await expect(problem).toHaveText('Please check your email address.');
  await page.getByLabel('Work email').fill('sam@gmail.com');
  await download.click();
  await expect(problem).toHaveText('Please use your work email address.');
  await page.getByLabel('Work email').fill('sam@example.gov.au');
  await page.getByLabel('OptimoGov can email me').uncheck();
  await download.click();
  await expect(problem).toHaveText('Please tick the box so we can send you your report.');
});

test('downloads the report and sends only the answers', async ({ page }) => {
  const scripts: string[] = [];
  page.on('request', (request) => scripts.push(request.url()));
  let body: unknown;
  await page.route('/api/forms/health-check', (route) => {
    body = route.request().postDataJSON();
    return route.fulfill(accepted);
  });
  await start(page, ['Courses, classes and programs']);
  await answer(page, 'ABCD');
  await fillReport(page);
  const before = scripts.length;
  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download my report' }).click(),
  ]);
  expect(download.suggestedFilename()).toBe('Booking-Health-Check-Example-Council.pdf');
  const pdf = (await readFile(await download.path())).toString('latin1');
  expect(pdf.startsWith('%PDF-')).toBe(true);
  expect(pdf).toContain('Prepared for Sam Lee');
  expect(pdf.match(/\/Type \/Page\b/g)).toHaveLength(2);
  // The PDF library is only fetched now.
  expect(scripts.slice(before).some((url) => url.endsWith('.js'))).toBe(true);

  await expect(page.getByText('Your report is downloading.')).toBeVisible();
  await expect(page.locator('app-report-form [role=alert]')).toHaveCount(0);
  expect(body).toMatchObject({
    firstName: 'Sam',
    council: 'Example Council',
    services: ['courses'],
    answers: { pay: 0, approve: 1, courses: 2, finance: 3 },
    source: { page: '/health-check.html' },
  });
  expect(body).not.toHaveProperty('score');
});

test('still downloads when the email fails, and says so', async ({ page }) => {
  let failing = true;
  await page.route('/api/forms/health-check', (route) =>
    failing
      ? route.fulfill({
          status: 503,
          json: { ok: false, requestId: 'x', error: { code: 'mail_unavailable' } },
        })
      : route.fulfill(accepted),
  );
  await start(page, ['Courses, classes and programs']);
  await answer(page, 'AAAA');
  await fillReport(page);
  await Promise.all([
    page.waitForEvent('download'),
    page.getByRole('button', { name: 'Download my report' }).click(),
  ]);
  const failure = page.locator('app-report-form [role=alert]');
  await expect(failure).toContainText('Sorry, your details did not send.');
  failing = false;
  await page.getByRole('button', { name: 'Send my details again' }).click();
  await expect(failure).toHaveCount(0);
});

test('the report arrives as one email, with the score worked out by the server', async ({
  page,
}) => {
  const council = uniqueName('Report Council');
  await start(page, ['Courses, classes and programs']);
  await answer(page, 'ABCD');
  await fillReport(page);
  await page.getByLabel('Council', { exact: true }).fill(council);
  await Promise.all([
    page.waitForEvent('download'),
    page.waitForResponse('/api/forms/health-check'),
    page.getByRole('button', { name: 'Download my report' }).click(),
  ]);
  const mails = await emailsAbout(council);
  expect(mails.map(({ headers }) => headers['subject'])).toEqual([
    `Health Check report: ${council}, score 50/100`,
  ]);
  expect(mails[0].text).toContain('Services:          courses\n');
});
