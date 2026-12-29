export type FormsMode = 'off' | 'mock';

export interface ServerConfig {
  readonly production: boolean;
  readonly port: number;
  readonly publicOrigin: URL;
  /** Host names the Angular engine may answer for. */
  readonly allowedHosts: readonly string[];
  readonly formsMode: FormsMode;
}

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

/** Reads the environment once at start-up and stops the server on a value it cannot trust. */
export function readConfig(env: Readonly<Record<string, string | undefined>>): ServerConfig {
  const production = env['NODE_ENV'] === 'production';
  const publicOrigin = readOrigin(env['PUBLIC_ORIGIN'] || 'https://optimogov.com');

  return {
    production,
    port: readPort(env['PORT'] || '3000'),
    publicOrigin,
    allowedHosts: [...new Set([publicOrigin.hostname, ...LOCAL_HOSTS])],
    formsMode: readFormsMode(env['FORMS_MODE'] || 'off', production),
  };
}

function readPort(value: string): number {
  const port = Number(value);
  if (!/^\d+$/.test(value) || port < 1 || port > 65535) {
    throw new Error('PORT must be a whole number from 1 to 65535.');
  }
  return port;
}

function readOrigin(value: string): URL {
  const url = URL.canParse(value) ? new URL(value) : null;
  if (!url || !/^https?:$/.test(url.protocol) || url.origin !== value.replace(/\/$/, '')) {
    throw new Error('PUBLIC_ORIGIN must be an origin only, such as https://optimogov.com.');
  }
  return url;
}

function readFormsMode(value: string, production: boolean): FormsMode {
  if (value !== 'off' && value !== 'mock') {
    throw new Error('FORMS_MODE must be "off" or "mock".');
  }
  if (value === 'mock' && production) {
    throw new Error('FORMS_MODE=mock is refused in production, because it would lose real leads.');
  }
  return value;
}
