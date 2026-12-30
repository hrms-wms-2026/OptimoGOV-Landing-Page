import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { request as httpRequest } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import express from 'express';
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from 'vitest';

import { ROUTED_PAGES } from '../../src/content/page-registry';
import { REDIRECTS } from '../../src/content/redirects';
import { createApp } from '../../src/server/app';
import {
  type EmailService,
  MailError,
  MockEmailService,
  createEmailService,
} from '../../src/server/mail/email.service';
import { FORM_LIMIT } from '../../src/server/middleware/rate-limit';
import { securityHeaders } from '../../src/server/middleware/security-headers';
import { Logger } from '../../src/server/observability/logger';
import { Metrics } from '../../src/server/observability/metrics';
import { FORM_NAMES } from '../../src/server/validators/forms.validator';
import { FORMS } from './fixtures';

const INLINE = 'window.start = 1;';

let browserDir: string;
let emails: EmailService;
let origin: string;
let stop: () => void;
let log: string[];
const metrics = new Metrics();

beforeAll(() => {
  browserDir = mkdtempSync(join(tmpdir(), 'optimogov-'));
  mkdirSync(join(browserDir, '404.html'));
  mkdirSync(join(browserDir, 'about.html'));
  writeFileSync(join(browserDir, '404.html/index.html'), '<h1>gone</h1>');
  writeFileSync(join(browserDir, 'index.html'), `<script>${INLINE}</script>`);
  writeFileSync(join(browserDir, 'about.html/index.html'), 'raw file');
  writeFileSync(join(browserDir, 'chunk-XRZuXhCq.js'), '1');
  writeFileSync(join(browserDir, 'large-ABCDEFGH.js'), 'x'.repeat(5000));
  writeFileSync(join(browserDir, 'film.mp4'), 'x'.repeat(2000));
  writeFileSync(join(browserDir, 'logo.png'), 'logo');
});

afterAll(() => rmSync(browserDir, { recursive: true }));

// A new server for each test, because it remembers how many forms were sent.
beforeEach(async () => {
  emails = createEmailService({ mode: 'off' });
  log = [];
  const app = createApp({
    browserDir,
    isPage: (path) => path === '/' || path === '/about.html' || path === '/broken.html',
    redirects: REDIRECTS,
    renderPage: (request, response, next) => {
      if (request.path === '/broken.html') {
        next(new Error('secret detail'));
      } else {
        response.type('html').send(`<h1>${request.path}</h1>`);
      }
    },
    emails: { send: (...details) => emails.send(...details) },
    logger: new Logger({ environment: 'test', release: 'r1' }, (line) => log.push(line)),
    metrics,
    analyticsId: 'G-TEST',
    allowedHosts: ['optimogov.com', '127.0.0.1'],
    trustProxy: 1,
    secureHeaders: true,
  });
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  stop = () => server.close();
});

afterEach(() => stop());

const get = (path: string) => fetch(origin + path, { redirect: 'manual' });
const post = (path: string, body: unknown, headers: Record<string, string> = {}) =>
  fetch(origin + path, {
    method: 'POST',
    body: typeof body === 'string' ? body : JSON.stringify(body),
    headers: { 'Content-Type': 'application/json', ...headers },
  });

describe('health', () => {
  it('answers with the status only and is never cached', async () => {
    const response = await get('/api/health');
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.has('x-powered-by')).toBe(false);
    expect(await response.json()).toEqual({ status: 'ok' });
  });
});

describe('settings', () => {
  it('tells the browser the measurement id and is never cached', async () => {
    const response = await get('/api/settings');
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toEqual({ analyticsId: 'G-TEST' });
  });
});

describe('unknown API addresses', () => {
  it.each(['/api', '/api/nope', '/api/forms/demo', '/api/forms/other'])(
    'answers %s with a JSON 404',
    async (path) => {
      const response = await get(path);
      expect(response.status).toBe(404);
      expect(await response.json()).toMatchObject({ ok: false, error: { code: 'not_found' } });
    },
  );
});

describe('forms', () => {
  it.each(FORM_NAMES)('sends one email for %s', async (form) => {
    const mock = new MockEmailService();
    emails = mock;
    const response = await post(`/api/forms/${form}`, FORMS[form]);
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(await response.json()).toEqual({
      ok: true,
      requestId: response.headers.get('x-request-id'),
    });
    expect(mock.emails).toHaveLength(1);
    expect(mock.emails[0].subject).toContain('Example Council');
  });

  it('says which fields are wrong and sends nothing', async () => {
    const mock = new MockEmailService();
    emails = mock;
    const response = await post('/api/forms/demo', { ...FORMS.demo, firstName: '', email: 'x' });
    expect(response.status).toBe(400);
    expect(await response.json()).toMatchObject({
      error: {
        code: 'invalid_input',
        fields: {
          firstName: 'Please fill this in.',
          email: 'Please enter a valid email address.',
        },
      },
    });
    expect(mock.emails).toHaveLength(0);
  });

  it.each([
    ['not_configured', 'mail_unavailable'],
    ['rejected', 'mail_unavailable'],
    ['unavailable', 'mail_unavailable'],
    ['unknown', 'mail_unconfirmed'],
  ] as const)('never reports success when mail is %s', async (outcome, code) => {
    emails = { send: () => Promise.reject(new MailError(outcome, 'ECODE')) };
    const response = await post('/api/forms/demo', FORMS.demo);
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ ok: false, error: { code } });
    expect(log.join()).toContain(`"outcome":"${outcome}","providerCode":"ECODE"`);
  });

  it.each([
    ['broken JSON', '{', 400, 'invalid_input'],
    ['a list', '[]', 400, 'invalid_input'],
    ['too much text', JSON.stringify({ notes: 'x'.repeat(40_000) }), 413, 'payload_too_large'],
  ])('refuses %s', async (_name, body, status, code) => {
    const response = await post('/api/forms/demo', body);
    expect(response.status).toBe(status);
    expect(await response.json()).toMatchObject({ error: { code } });
  });

  it('refuses a form that is not sent as JSON', async () => {
    const headers = { 'Content-Type': 'text/plain' };
    const response = await post('/api/forms/demo', FORMS.demo, headers);
    expect(response.status).toBe(400);
  });

  it.each<Record<string, string>>([
    { Origin: 'https://other.example' },
    { Origin: 'null' },
    { 'Sec-Fetch-Site': 'cross-site' },
  ])('refuses a form from another website: %o', async (headers) => {
    emails = new MockEmailService();
    const response = await post('/api/forms/demo', FORMS.demo, headers);
    expect(response.status).toBe(403);
  });

  it('refuses a form for another host', async () => {
    const status = await new Promise((resolve) => {
      httpRequest(
        `${origin}/api/forms/demo`,
        { method: 'POST', headers: { Host: 'other.example' } },
        (response) => resolve(response.resume().statusCode),
      ).end();
    });
    expect(status).toBe(403);
  });

  it('accepts a form from the public address', async () => {
    emails = new MockEmailService();
    const headers = { Origin: 'https://optimogov.com', 'Sec-Fetch-Site': 'same-origin' };
    expect((await post('/api/forms/demo', FORMS.demo, headers)).status).toBe(200);
  });

  it('stops one address that sends too many, and nobody else', async () => {
    emails = new MockEmailService();
    const from = (address: string) =>
      post('/api/forms/enquiry', FORMS.enquiry, { 'X-Forwarded-For': address });
    for (let i = 0; i < FORM_LIMIT.attempts; i++) {
      expect((await from('203.0.113.1')).status).toBe(200);
    }
    const blocked = await from('203.0.113.1');
    expect(blocked.status).toBe(429);
    expect(Number(blocked.headers.get('retry-after'))).toBeGreaterThan(0);
    expect(await blocked.json()).toMatchObject({ error: { code: 'throttled' } });
    expect((await from('203.0.113.2')).status).toBe(200);
    expect((await get('/api/health')).status).toBe(200);
  });
});

describe('logs and metrics', () => {
  it('link an answer to its log lines and hold nothing a visitor typed', async () => {
    emails = new MockEmailService();
    metrics.report();
    const response = await post('/api/forms/demo?email=sam@example.gov.au', FORMS.demo);
    await post('/api/forms/demo', { ...FORMS.demo, email: 'sam@', 'sam@example.gov.au': 1 });
    await get('/nope/sam@example.gov.au');
    await response.text();

    const lines = log.map((line) => JSON.parse(line) as Record<string, unknown>);
    const id = response.headers.get('x-request-id');
    expect(lines.filter(({ requestId }) => requestId === id)).toMatchObject([
      { event: 'form.accepted', form: 'demo', release: 'r1' },
      { event: 'http.answered', route: '/api/forms/demo', status: 200, method: 'POST' },
    ]);
    const report = JSON.stringify(metrics.report());
    expect(report).toContain('"forms{form=demo,outcome=accepted}":1');
    expect(report).toContain('"forms{form=demo,outcome=invalid}":1');
    for (const typed of ['sam@', 'Sam', 'Lee', 'Example Council']) {
      expect(log.join() + report).not.toContain(typed);
    }
  });
});

describe('security headers', () => {
  it('allow our own files and the scripts Angular put in the pages, and no others', async () => {
    const { headers } = await get('/about.html');
    const policy = headers.get('content-security-policy') ?? '';
    const hash = createHash('sha256').update(INLINE).digest('base64');
    expect(policy).toContain(
      `script-src 'self' 'sha256-${hash}' https://www.googletagmanager.com;`,
    );
    expect(policy).toContain("frame-ancestors 'none'");
    expect(headers.get('strict-transport-security')).toBe('max-age=31536000');
    expect(headers.get('x-content-type-options')).toBe('nosniff');
  });

  it('keep Google out while there is no measurement id', async () => {
    const app = express()
      .use(securityHeaders(browserDir, ''))
      .get('/', (_request, response) => void response.send('ok'));
    const server = app.listen(0);
    await new Promise((resolve) => server.once('listening', resolve));
    const { port } = server.address() as AddressInfo;
    const { headers } = await fetch(`http://127.0.0.1:${port}/`);
    server.close();
    expect(headers.get('content-security-policy')).not.toContain('google');
  });
});

describe('pages', () => {
  it('serves a live page', async () => {
    const response = await get('/about.html');
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('public, max-age=0, must-revalidate');
    expect(await response.text()).toBe('<h1>/about.html</h1>');
  });

  it.each([
    '/nope',
    '/nope.html',
    '/404.html',
    '/about.html/',
    '/about.html/index.html',
    '/about%2Ehtml/index.html',
    '/ABOUT.html',
    '/%E0%A4%A',
  ])('answers %s with the 404 page', async (path) => {
    const response = await get(path);
    expect(response.status).toBe(404);
    expect(await response.text()).toBe('<h1>gone</h1>');
  });

  it('moves /index.html to / and keeps the query', async () => {
    const response = await get('/index.html?utm_source=x');
    expect(response.status).toBe(301);
    expect(response.headers.get('location')).toBe('/?utm_source=x');
  });

  it('moves every old address that has a new page, with or without the last slash', async () => {
    const live = new Set<string>(ROUTED_PAGES.map((page) => page.path));
    expect(REDIRECTS).toHaveLength(20);
    for (const { from, to } of REDIRECTS) {
      for (const path of [from, from.slice(0, -1)]) {
        const response = await get(`${path}?utm_source=x&a=1`);
        // The handover names no new page for the old terms of use.
        expect(response.status, path).toBe(to ? 301 : 404);
        expect(response.headers.get('location')).toBe(to && `${to}?utm_source=x&a=1`);
      }
      expect(to === null || live.has(to), `${from} leads to a live page`).toBe(true);
    }
  });

  it('compresses text and lets a video be read in parts', async () => {
    const script = await get('/large-ABCDEFGH.js');
    expect(script.headers.get('content-encoding')).toBeTruthy();
    expect(script.headers.get('vary')).toContain('Accept-Encoding');
    const part = await fetch(`${origin}/film.mp4`, { headers: { Range: 'bytes=0-3' } });
    expect(part.status).toBe(206);
    expect(part.headers.get('content-range')).toBe('bytes 0-3/2000');
    expect(part.headers.has('content-encoding')).toBe(false);
  });

  it('stays a 404 when part of a missing file is asked for', async () => {
    const response = await fetch(`${origin}/nope.mp4`, { headers: { Range: 'bytes=0-3' } });
    expect(response.status).toBe(404);
  });

  it('confirms a file that has not changed without sending it again', async () => {
    const etag = (await get('/logo.png')).headers.get('etag') ?? '';
    const again = await fetch(`${origin}/logo.png`, {
      headers: { 'If-None-Match': etag, 'Cache-Control': 'max-age=0' },
    });
    expect(again.status).toBe(304);
  });

  it('only caches hashed files for good', async () => {
    const hashed = await get('/chunk-XRZuXhCq.js');
    const plain = await get('/logo.png');
    expect(hashed.headers.get('cache-control')).toContain('immutable');
    expect(plain.headers.get('cache-control')).toBe('public, max-age=0, must-revalidate');
  });

  it('refuses other methods', async () => {
    expect((await post('/about.html', '{}')).status).toBe(405);
  });

  it('hides the reason when a page fails, and logs where it happened', async () => {
    const response = await get('/broken.html');
    expect(response.status).toBe(500);
    expect(await response.text()).not.toContain('secret detail');
    expect(log.join()).toContain('"event":"http.failed"');
    expect(log.join()).not.toContain('secret detail');
  });
});
