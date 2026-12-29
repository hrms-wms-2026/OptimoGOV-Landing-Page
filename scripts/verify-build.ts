/** Checks the built site: every live page is real HTML and no server code reached the browser. */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROUTED_PAGES } from '../src/content/page-registry.ts';
import { SITE } from '../src/content/site.ts';

const dist = join(import.meta.dirname, '../dist/optimo-landing');
const browser = join(dist, 'browser');
const problems: string[] = [];
const expect = (ok: boolean, message: string) => {
  if (!ok) problems.push(message);
};
const escapeHtml = (text: string) => text.replaceAll('&', '&amp;');

expect(existsSync(join(dist, 'server/server.mjs')), 'server/server.mjs is missing');

const built = readdirSync(browser, { recursive: true, encoding: 'utf8' }).map((file) =>
  file.replaceAll('\\', '/'),
);
const expected = ROUTED_PAGES.map((page) => `${page.path.slice(1)}/index.html`.replace(/^\//, ''));
for (const file of built.filter((name) => name.endsWith('index.html'))) {
  expect(expected.includes(file), `${file} was built but is not in the registry`);
}

for (const [index, page] of ROUTED_PAGES.entries()) {
  const file = join(browser, expected[index]);
  if (!existsSync(file)) {
    problems.push(`${page.path} was not prerendered`);
    continue;
  }
  const html = readFileSync(file, 'utf8');
  const count = (pattern: RegExp) => html.match(pattern)?.length ?? 0;
  expect(html.includes(`<title>${escapeHtml(page.title)}</title>`), `${page.path}: wrong title`);
  expect(count(/<h1[\s>]/g) === 1, `${page.path}: needs exactly one h1`);
  expect(count(/<meta name="description"/g) === 1, `${page.path}: needs one description`);
  const canonical = `<link rel="canonical" href="${SITE.origin}${page.path}">`;
  expect(html.includes(canonical) === page.indexable, `${page.path}: wrong canonical link`);
  expect(/content="noindex"/.test(html) !== page.indexable, `${page.path}: wrong robots tag`);
}

// Every link, picture and script on our own site has to lead somewhere, and #parts have to exist.
const ids = new Map<string, Set<string>>();
for (const [index, page] of ROUTED_PAGES.entries()) {
  const html = readFileSync(join(browser, expected[index]), 'utf8');
  ids.set(page.path, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id)));
}
/** Parts that a script on the page opens. */
const OPENED_BY_SCRIPT = ['/resources.html#video', '/contact.html#enquire'];
for (const [index, page] of ROUTED_PAGES.entries()) {
  const html = readFileSync(join(browser, expected[index]), 'utf8');
  const links = [...html.matchAll(/\s(?:href|src|poster)="([^"]+)"/g)].map(([, link]) => link);
  for (const [, files] of html.matchAll(/\ssrcset="([^"]+)"/g)) {
    links.push(...files.split(', ').map((file) => file.split(' ')[0]));
  }
  for (const link of links) {
    const url = new URL(link.replaceAll('&amp;', '&'), `${SITE.origin}/`);
    if (url.origin !== SITE.origin) continue;
    const path = decodeURIComponent(url.pathname);
    const parts = ids.get(path);
    expect(Boolean(parts) || built.includes(path.slice(1)), `${page.path}: broken link ${link}`);
    const known = !url.hash || OPENED_BY_SCRIPT.includes(path + url.hash);
    expect(!parts || known || parts.has(url.hash.slice(1)), `${page.path}: no such part ${link}`);
  }
  for (const property of ['title', 'description', 'image', 'url']) {
    const tag = `<meta property="og:${property}" content="`;
    expect(html.includes(tag) || !page.indexable, `${page.path}: og:${property} is missing`);
  }
}

const SERVER_ONLY = ['SMTP_', 'nodemailer', 'MAIL_TO', 'FORMS_MODE', 'node:crypto', 'x-powered-by'];
for (const file of built.filter((name) => name.endsWith('.js'))) {
  const code = readFileSync(join(browser, file), 'utf8');
  for (const marker of SERVER_ONLY) {
    expect(!code.includes(marker), `${file} contains server-only text "${marker}"`);
  }
}
expect(!built.some((name) => name.endsWith('.map')), 'Source maps are in the public files');

if (problems.length > 0) {
  console.error(`Build check failed:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`Build check passed: ${ROUTED_PAGES.length} prerendered pages.`);
