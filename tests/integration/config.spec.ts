import { describe, expect, it } from 'vitest';

import { readConfig } from '../../src/server/config/env';

const SMTP = { SMTP_HOST: 'smtp.example.com', SMTP_USER: 'web@optimogov.com', SMTP_PASS: 'x' };

describe('readConfig', () => {
  it('has safe defaults', () => {
    const config = readConfig({});
    expect(config).toMatchObject({
      production: false,
      port: 3000,
      trustProxy: 0,
      mail: { mode: 'off' },
      analyticsId: '',
    });
    expect(config.allowedHosts).toContain('optimogov.com');
  });

  it('leaves mail off while the example file has not been filled in', () => {
    const example = { SMTP_HOST: '', SMTP_PORT: '', MAIL_TO: 'enquiry@optimogov.com' };
    expect(readConfig(example).mail).toEqual({ mode: 'off' });
  });

  it('turns mail on as soon as the server, user and password are there', () => {
    expect(readConfig({ ...SMTP, NODE_ENV: 'production' }).mail).toEqual({
      mode: 'smtp',
      smtp: {
        host: 'smtp.example.com',
        port: 587,
        secure: false,
        requireTls: true,
        auth: { user: 'web@optimogov.com', pass: 'x' },
        from: 'web@optimogov.com',
        to: 'enquiry@optimogov.com',
      },
    });
    expect(readConfig({ ...SMTP, SMTP_PORT: '465' }).mail).toMatchObject({
      smtp: { secure: true },
    });
  });

  it('turns analytics on as soon as the id is there', () => {
    expect(readConfig({ GA_MEASUREMENT_ID: '' }).analyticsId).toBe('');
    expect(readConfig({ GA_MEASUREMENT_ID: 'G-ABC123' }).analyticsId).toBe('G-ABC123');
  });

  it('reads the proxies in front', () => {
    expect(readConfig({ TRUST_PROXY: '2' }).trustProxy).toBe(2);
    expect(readConfig({ TRUST_PROXY: '10.0.0.0/8, ::1' }).trustProxy).toEqual([
      '10.0.0.0/8',
      '::1',
    ]);
  });

  it.each([
    ['PORT', { PORT: '0' }],
    ['PORT', { PORT: '3000x' }],
    ['PUBLIC_ORIGIN', { PUBLIC_ORIGIN: 'optimogov.com' }],
    ['PUBLIC_ORIGIN', { PUBLIC_ORIGIN: 'https://optimogov.com/path' }],
    ['TRUST_PROXY', { TRUST_PROXY: 'true' }],
    ['FORMS_MODE', { FORMS_MODE: 'yes' }],
    ['FORMS_MODE', { FORMS_MODE: 'mock', NODE_ENV: 'production' }],
    ['SMTP_HOST', { SMTP_USER: 'web' }],
    ['SMTP_PASS', { ...SMTP, SMTP_PASS: '' }],
    ['SMTP_PORT', { ...SMTP, SMTP_PORT: 'tls' }],
    ['SMTP_SECURE', { ...SMTP, SMTP_SECURE: 'yes' }],
    ['SMTP_REQUIRE_TLS', { ...SMTP, SMTP_REQUIRE_TLS: 'false' }],
    ['SMTP_AUTH_MODE', { ...SMTP, SMTP_AUTH_MODE: 'oauth2' }],
    ['GA_MEASUREMENT_ID', { GA_MEASUREMENT_ID: 'UA-1234-1' }],
    ['MAIL_FROM', { ...SMTP, SMTP_USER: 'web' }],
    ['MAIL_FROM', { ...SMTP, MAIL_FROM: 'OptimoGov <web@optimogov.com>' }],
    ['MAIL_TO', { ...SMTP, MAIL_TO: 'a@optimogov.com, b@optimogov.com' }],
  ])('names %s when it is wrong in %o', (name, env) => {
    expect(() => readConfig(env)).toThrow(name);
  });
});
