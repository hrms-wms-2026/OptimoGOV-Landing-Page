import { type Page, expect, test } from '@playwright/test';

import { SERVICE_AREAS } from '../../src/content/solutions/service-areas';
import { emailsAbout, openPage, uniqueName } from './helpers';

const accepted = { json: { ok: true, requestId: 'test' } };

const chosenForm = (page: Page) => page.getByRole('radio', { checked: true });

const chosenAreas = (page: Page) =>
  page.locator('app-demo-form').getByRole('button', { pressed: true });

async function fillDemo(page: Page) {
  await page.getByLabel('First name').fill('Sam');
  await page.getByLabel('Last name').fill('Lee');
  await page.locator('#dEmail').fill('sam@example.gov.au');
  await page.locator('#dOrg').fill('Example Council');
}

test.describe('the address chooses the form', () => {
  for (const [path, topic] of [
    ['?topic=pricing#enquire', 'Pricing quote'],
    ['?topic=partnering#enquire', 'Partnering'],
    ['?topic=investor#enquire', 'Investor enquiry'],
    ['?topic=tender', 'Tender or RFP'],
    ['?topic=security#enquire', 'Security information'],
    ['?topic=support#enquire', 'Support for existing customers'],
    ['#enquire', 'General question'],
    ['#enquiry', 'General question'],
  ]) {
    test(`${path} opens the enquiry about "${topic}"`, async ({ page }) => {
      await openPage(page, `/contact.html${path}`);
      await expect(chosenForm(page)).toContainText('Make an enquiry');
      await expect(page.getByLabel('What is it about?')).toHaveValue(topic);
      await expect(page.locator('#dFirst')).toBeHidden();
    });
  }

  test('each service area starts selected and can be changed', async ({ page }) => {
    for (const { id, name } of SERVICE_AREAS) {
      await openPage(page, `/contact.html?solution=${id}`);
      await expect(chosenForm(page)).toContainText('Book a demo');
      const pressed = chosenAreas(page);
      await expect(pressed).toHaveText(name);
      await pressed.click();
      await expect(pressed).toHaveCount(0);
    }
  });

  test('an unknown topic opens the demo form', async ({ page }) => {
    await openPage(page, '/contact.html?topic=other&solution=nope');
    await expect(chosenForm(page)).toContainText('Book a demo');
    await expect(chosenAreas(page)).toHaveCount(0);
  });

  test('a link on the page itself switches the form', async ({ page }) => {
    await openPage(page, '/contact.html');
    await page.evaluate(() => {
      location.hash = '#enquire';
    });
    await expect(chosenForm(page)).toContainText('Make an enquiry');
  });
});

test('the country follows the region until the visitor changes it', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('og-region', 'uk'));
  await openPage(page, '/contact.html');
  const country = page.locator('#dRegion');
  await expect(country).toHaveValue('United Kingdom');
  await country.selectOption('Ireland');
  await page
    .locator('app-footer')
    .getByRole('button', { name: /Canada/ })
    .click();
  await expect(country).toHaveValue('Ireland');
});

test('the arrow keys switch the form and nothing typed is lost', async ({ page }) => {
  await openPage(page, '/contact.html');
  await page.getByLabel('First name').fill('Sam');
  await page.getByRole('radio', { name: /Book a demo/ }).focus();
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('radio', { name: /Make an enquiry/ })).toBeFocused();
  await expect(page.getByLabel('Your message')).toBeVisible();
  await page.keyboard.press('ArrowLeft');
  await expect(page.getByLabel('First name')).toHaveValue('Sam');
});

test('missing details are pointed out and nothing is sent', async ({ page }) => {
  let sent = 0;
  await page.route('/api/forms/*', (route) => route.fulfill(accepted).then(() => sent++));
  await openPage(page, '/contact.html');
  await page.getByRole('button', { name: 'Request my demo' }).click();
  await expect(page.getByLabel('First name')).toBeFocused();
  await expect(page.getByLabel('First name')).toHaveAccessibleDescription('Please fill this in.');
  await expect(page.locator('app-demo-form [aria-invalid]')).toHaveCount(4);

  await fillDemo(page);
  await expect(page.locator('app-demo-form [aria-invalid]')).toHaveCount(0);
  await page.locator('#dEmail').fill('sam@example');
  await page.getByRole('button', { name: 'Request my demo' }).click();
  await expect(page.locator('#dEmail')).toHaveAccessibleDescription(
    'Please enter a valid email address.',
  );
  expect(sent).toBe(0);
});

test('a demo request is sent once and thanked', async ({ page }) => {
  const bodies: unknown[] = [];
  await page.route('/api/forms/demo', async (route) => {
    bodies.push(route.request().postDataJSON());
    await new Promise((resolve) => setTimeout(resolve, 300));
    await route.fulfill(accepted);
  });
  await openPage(page, '/contact.html?solution=events&utm_source=news&utm_campaign=spring');
  await fillDemo(page);
  await page.getByRole('button', { name: 'Waste Management' }).click();
  const send = page.getByRole('button', { name: 'Request my demo' });
  await send.dblclick();
  await expect(send).toBeDisabled();

  const thanks = page.getByRole('heading', { name: 'Thank you, Sam.' });
  await expect(thanks).toBeFocused();
  await expect(page.getByText('We have your demo request.')).toBeVisible();
  expect(bodies).toEqual([
    {
      firstName: 'Sam',
      lastName: 'Lee',
      email: 'sam@example.gov.au',
      phone: '',
      organisation: 'Example Council',
      jobTitle: '',
      region: 'Australia',
      notes: '',
      solutions: ['Event Management', 'Waste Management'],
      source: {
        page: '/contact.html',
        siteRegion: 'au',
        landingPage: '/contact.html',
        referrer: '',
        utmSource: 'news',
        utmCampaign: 'spring',
      },
    },
  ]);

  await page.getByRole('button', { name: 'Send another' }).click();
  await expect(page.getByLabel('First name')).toBeFocused();
  await expect(page.getByLabel('First name')).toHaveValue('');
  await expect(chosenAreas(page)).toHaveCount(0);
});

test('an enquiry is sent and thanked by first name', async ({ page }) => {
  let body: unknown;
  await page.route('/api/forms/enquiry', (route) => {
    body = route.request().postDataJSON();
    return route.fulfill(accepted);
  });
  await openPage(page, '/contact.html?topic=tender');
  await page.getByLabel('Your name').fill(' Sam Lee ');
  await page.locator('#eEmail').fill('sam@example.gov.au');
  await page.locator('#eOrg').fill('Example Council');
  await page.getByLabel('Your message').fill('Hello');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you, Sam.' })).toBeVisible();
  expect(body).toMatchObject({ name: 'Sam Lee', topic: 'Tender or RFP', message: 'Hello' });
});

for (const [name, status, code, message] of [
  ['the mail service is down', 503, 'mail_unavailable', 'that did not send. Please try again'],
  ['nobody knows if it was sent', 503, 'mail_unconfirmed', 'may not have reached us'],
  ['the server refuses the details', 400, 'invalid_input', 'Please check your details'],
  ['there were too many attempts', 429, 'throttled', 'too many attempts'],
] as const) {
  test(`nothing is lost when ${name}`, async ({ page }) => {
    let failing = true;
    await page.route('/api/forms/demo', (route) =>
      failing
        ? route.fulfill({ status, json: { ok: false, requestId: 'x', error: { code } } })
        : route.fulfill(accepted),
    );
    await openPage(page, '/contact.html');
    await fillDemo(page);
    const send = page.getByRole('button', { name: 'Request my demo' });
    await send.click();
    const failure = page.getByRole('alert');
    await expect(failure).toContainText(message);
    await expect(failure).toBeFocused();
    await expect(page.getByLabel('First name')).toHaveValue('Sam');
    await expect(page.getByRole('heading', { name: /Thank you/ })).toHaveCount(0);

    failing = false;
    await send.click();
    await expect(page.getByRole('heading', { name: 'Thank you, Sam.' })).toBeVisible();
  });
}

test('a lost connection is not reported as sent', async ({ page }) => {
  await page.route('/api/forms/demo', (route) => route.abort());
  await openPage(page, '/contact.html');
  await fillDemo(page);
  await page.getByRole('button', { name: 'Request my demo' }).click();
  await expect(page.getByRole('alert')).toContainText('did not send');
});

test('both forms arrive as one email each', async ({ page }) => {
  const council = uniqueName('Demo Council');
  await openPage(page, '/contact.html?solution=events&utm_source=news');
  await fillDemo(page);
  await page.locator('#dOrg').fill(council);
  await page.locator('#dNotes').fill('Line one\nLine two');
  await page.getByRole('button', { name: 'Request my demo' }).dblclick();
  await expect(page.getByRole('heading', { name: 'Thank you, Sam.' })).toBeVisible();

  await openPage(page, '/contact.html?topic=tender');
  await page.getByLabel('Your name').fill('Sam Lee');
  await page.locator('#eEmail').fill('sam@example.gov.au');
  await page.locator('#eOrg').fill(council);
  await page.getByLabel('Your message').fill('Hello');
  await page.getByRole('button', { name: 'Send message' }).click();
  await expect(page.getByRole('heading', { name: 'Thank you, Sam.' })).toBeVisible();

  const mails = await emailsAbout(council);
  expect(mails.map(({ headers }) => headers['subject'])).toEqual([
    `Demo request: ${council}, Australia`,
    `Enquiry (Tender or RFP): ${council}`,
  ]);
  expect(mails[0]).toMatchObject({
    to: ['enquiry@optimogov.com'],
    headers: { 'reply-to': 'sam@example.gov.au' },
  });
  expect(mails[0].text).toContain('Wants to see:      Event Management\n');
  expect(mails[0].text).toContain('Notes:             Line one\nLine two\n');
  expect(mails[0].text).toContain('Campaign:          news /');
});
