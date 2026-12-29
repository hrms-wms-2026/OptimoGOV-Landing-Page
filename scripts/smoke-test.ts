/**
 * Checks a running copy of the site after a release. It sends no email and changes nothing.
 *
 *   npm run smoke -- https://optimogov.com
 */
import { ROUTED_PAGES } from '../src/content/page-registry.ts';
import { REDIRECTS } from '../src/content/redirects.ts';

const origin = (process.argv[2] ?? 'http://localhost:3000').replace(/\/$/, '');
const problems: string[] = [];
const expect = (ok: boolean, message: string) => {
  if (!ok) problems.push(message);
};
const get = (path: string, headers: Record<string, string> = {}) =>
  fetch(origin + path, { redirect: 'manual', headers, signal: AbortSignal.timeout(10_000) });

const health = await get('/api/health');
expect(health.status === 200, `/api/health answers ${health.status}`);
expect(health.headers.get('cache-control') === 'no-store', '/api/health can be cached');

let home = '';
for (const page of ROUTED_PAGES.filter(({ id }) => id !== 'not-found')) {
  const response = await get(page.path);
  const html = await response.text();
  if (page.path === '/') home = html;
  expect(response.status === 200, `${page.path} answers ${response.status}`);
  expect(html.includes('<h1'), `${page.path} has no heading`);
}

const missing = await get('/not-a-page');
expect(missing.status === 404, `An unknown address answers ${missing.status} instead of 404`);

for (const { from, to } of REDIRECTS) {
  if (!to) continue;
  const response = await get(`${from}?utm_source=smoke`);
  const target = new URL(response.headers.get('location') ?? '', origin);
  const moved =
    response.status === 301 && target.pathname + target.search === `${to}?utm_source=smoke`;
  expect(moved, `${from} does not move to ${to} with its query`);
}

const { headers } = await get('/');
for (const name of ['content-security-policy', 'strict-transport-security']) {
  expect(headers.has(name), `The ${name} header is missing`);
}
expect(!/immutable/.test(headers.get('cache-control') ?? ''), 'HTML is cached for good');

const script = /src="(main-[^"]+\.js)"/.exec(home)?.[1];
const code = await get(`/${script}`);
expect(code.status === 200, 'The main script does not load');
expect(/immutable/.test(code.headers.get('cache-control') ?? ''), 'Scripts are not cached');
expect(code.headers.has('content-encoding'), 'Scripts are not compressed');

const video = await get('/media/optimogov-platform-explainer.mp4', { Range: 'bytes=0-99' });
expect(video.status === 206, 'The video cannot be read in parts');

// An empty form shows that the form routes work. It is refused before any email is made.
const form = await fetch(`${origin}/api/forms/demo`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: '{}',
});
expect(form.status === 400, `An empty form answers ${form.status} instead of 400`);
expect(form.headers.get('cache-control') === 'no-store', 'Form answers can be cached');

if (problems.length > 0) {
  console.error(`${origin} has problems:\n- ${problems.join('\n- ')}`);
  process.exit(1);
}
console.log(`${origin} passed: ${ROUTED_PAGES.length} pages, old addresses, headers and forms.`);
