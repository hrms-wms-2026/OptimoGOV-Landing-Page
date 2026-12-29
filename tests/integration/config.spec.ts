import { describe, expect, it } from 'vitest';

import { readConfig } from '../../src/server/config/env';

describe('readConfig', () => {
  it('has safe defaults', () => {
    expect(readConfig({})).toMatchObject({ production: false, port: 3000, formsMode: 'off' });
    expect(readConfig({}).allowedHosts).toContain('optimogov.com');
  });

  it.each([
    { PORT: '0' },
    { PORT: '3000x' },
    { PUBLIC_ORIGIN: 'optimogov.com' },
    { PUBLIC_ORIGIN: 'https://optimogov.com/path' },
    { FORMS_MODE: 'yes' },
    { FORMS_MODE: 'mock', NODE_ENV: 'production' },
  ])('refuses %o', (env) => {
    expect(() => readConfig(env)).toThrow();
  });
});
