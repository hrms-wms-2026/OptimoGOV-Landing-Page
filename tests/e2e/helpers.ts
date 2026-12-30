import { type Page, test } from '@playwright/test';

import type { ReceivedMail } from '../mail-server';

/** Opens a page with the cookie question answered, once it is interactive. */
export async function openPage(page: Page, path = '/') {
  await page.addInitScript(() => localStorage.setItem('og-consent', 'no'));
  await page.goto(path, { waitUntil: 'networkidle' });
}

/** The emails the test mail server got about one organisation. */
export async function emailsAbout(organisation: string): Promise<readonly ReceivedMail[]> {
  const response = await fetch(String(test.info().config.metadata['mailList']));
  const mails = (await response.json()) as readonly ReceivedMail[];
  return mails.filter(({ text }) => text.includes(organisation));
}

/** A name no other test uses, because they all share one mail server. */
export function uniqueName(name: string): string {
  return `${name} ${test.info().project.name} ${Date.now()}`;
}
