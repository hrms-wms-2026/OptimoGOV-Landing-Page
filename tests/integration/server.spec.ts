import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';

import { createApp } from '../../src/server/app';
import {
  type FormDelivery,
  MockDelivery,
  UnavailableDelivery,
} from '../../src/server/forms/form-delivery';

let browserDir: string;
let delivery: FormDelivery;
let origin: string;
let stop: () => void;

beforeAll(async () => {
  browserDir = mkdtempSync(join(tmpdir(), 'optimogov-'));
  mkdirSync(join(browserDir, '404.html'));
  mkdirSync(join(browserDir, 'about.html'));
  writeFileSync(join(browserDir, '404.html/index.html'), '<h1>gone</h1>');
  writeFileSync(join(browserDir, 'about.html/index.html'), 'raw file');
  writeFileSync(join(browserDir, 'chunk-XRZuXhCq.js'), '1');
  writeFileSync(join(browserDir, 'logo.png'), 'logo');

  const app = createApp({
    browserDir,
    isPage: (path) => path === '/' || path === '/about.html' || path === '/broken.html',
    renderPage: (request, response, next) => {
      if (request.path === '/broken.html') {
        next(new Error('secret detail'));
      } else {
        response.type('html').send(`<h1>${request.path}</h1>`);
      }
    },
    delivery: { deliver: (submission) => delivery.deliver(submission) },
  });
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  stop = () => server.close();
});

afterAll(() => {
  stop();
  rmSync(browserDir, { recursive: true });
});

beforeEach(() => {
  delivery = new UnavailableDelivery();
});

const get = (path: string) => fetch(origin + path, { redirect: 'manual' });
const post = (path: string, body: string) =>
  fetch(origin + path, { method: 'POST', body, headers: { 'Content-Type': 'application/json' } });

describe('health', () => {
  it('answers with the status only and is never cached', async () => {
    const response = await get('/api/health');
    expect(response.status).toBe(200);
    expect(response.headers.get('cache-control')).toBe('no-store');
    expect(response.headers.has('x-powered-by')).toBe(false);
    expect(await response.json()).toEqual({ status: 'ok' });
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
  it.each(['demo', 'enquiry', 'health-check'])('hands %s to the delivery', async (form) => {
    const mock = new MockDelivery();
    delivery = mock;
    const fixture = readFileSync(join(import.meta.dirname, `../fixtures/${form}.json`), 'utf8');
    const response = await post(`/api/forms/${form}`, fixture);
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ ok: true });
    expect(mock.submissions).toMatchObject([{ form, body: JSON.parse(fixture) }]);
  });

  it('never reports success while mail is not connected', async () => {
    const response = await post('/api/forms/demo', '{}');
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ error: { code: 'mail_unavailable' } });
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

  it('only caches hashed files for good', async () => {
    const hashed = await get('/chunk-XRZuXhCq.js');
    const plain = await get('/logo.png');
    expect(hashed.headers.get('cache-control')).toContain('immutable');
    expect(plain.headers.get('cache-control')).toBe('public, max-age=0, must-revalidate');
  });

  it('refuses other methods', async () => {
    expect((await post('/about.html', '{}')).status).toBe(405);
  });

  it('hides the reason when a page fails', async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const response = await get('/broken.html');
    expect(response.status).toBe(500);
    expect(await response.text()).not.toContain('secret detail');
    expect(log).toHaveBeenCalledOnce();
    log.mockRestore();
  });
});
