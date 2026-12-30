import { SITE } from '../../content/site';
import { isEmail } from '../../shared/utils/email';

export interface SmtpConfig {
  readonly host: string;
  readonly port: number;
  /** True for TLS from the first byte (port 465), false for STARTTLS (port 587). */
  readonly secure: boolean;
  /** Only false for a test server on this computer. */
  readonly requireTls: boolean;
  /** Missing for a relay that trusts this server without a sign-in. */
  readonly auth?: { readonly user: string; readonly pass: string };
  readonly from: string;
  readonly to: string;
}

/** off: SMTP is not filled in yet. mock: accepted and kept in memory. */
export type MailConfig =
  { readonly mode: 'off' | 'mock' } | { readonly mode: 'smtp'; readonly smtp: SmtpConfig };

export interface ServerConfig {
  readonly production: boolean;
  readonly port: number;
  readonly publicOrigin: URL;
  /** Host names the site may be reached at. */
  readonly allowedHosts: readonly string[];
  /** Express "trust proxy": how many proxies are in front, or their addresses. */
  readonly trustProxy: number | readonly string[];
  /** Name of this build, for the logs. */
  readonly release: string;
  readonly mail: MailConfig;
  /** GA4 measurement id. Analytics stay off while it is empty. */
  readonly analyticsId: string;
}

type Env = Readonly<Record<string, string | undefined>>;

const LOCAL_HOSTS = ['localhost', '127.0.0.1', '[::1]'];

/** Reads the environment once at start-up and stops the server on a value it cannot trust. */
export function readConfig(env: Env): ServerConfig {
  const production = env['NODE_ENV'] === 'production';
  const publicOrigin = readOrigin(env['PUBLIC_ORIGIN'] || SITE.origin);

  return {
    production,
    port: readPort('PORT', env['PORT'] || '3000'),
    publicOrigin,
    allowedHosts: [...new Set([publicOrigin.hostname, ...LOCAL_HOSTS])],
    trustProxy: readTrustProxy(env['TRUST_PROXY'] || '0'),
    release: env['RELEASE'] || 'unknown',
    mail: readMail(env, production),
    analyticsId: readAnalyticsId(env['GA_MEASUREMENT_ID'] || ''),
  };
}

function readPort(name: string, value: string): number {
  const port = Number(value);
  if (!/^\d+$/.test(value) || port < 1 || port > 65535) {
    throw new Error(`${name} must be a whole number from 1 to 65535.`);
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

function readAnalyticsId(value: string): string {
  if (value && !/^G-[A-Z\d]+$/.test(value)) {
    throw new Error('GA_MEASUREMENT_ID must be a GA4 id, such as G-XXXXXXX, or empty.');
  }
  return value;
}

function readTrustProxy(value: string): number | readonly string[] {
  if (/^\d$/.test(value)) {
    return Number(value);
  }
  const addresses = value.split(',').map((address) => address.trim());
  if (!addresses.every((address) => /^[\da-f.:]*[.:][\da-f.:]*(?:\/\d{1,3})?$/i.test(address))) {
    throw new Error('TRUST_PROXY must be a number of proxies, or their addresses.');
  }
  return addresses;
}

function readMail(env: Env, production: boolean): MailConfig {
  const mode = env['FORMS_MODE'] || 'smtp';
  if (mode === 'mock') {
    if (production) {
      throw new Error(
        'FORMS_MODE=mock is refused in production, because it would lose real leads.',
      );
    }
    return { mode };
  }
  if (mode !== 'smtp') {
    throw new Error('FORMS_MODE must be "smtp" or "mock".');
  }
  const started = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS'].some((name) => env[name]);
  return started ? { mode, smtp: readSmtp(env) } : { mode: 'off' };
}

function readSmtp(env: Env): SmtpConfig {
  const host = env['SMTP_HOST'];
  if (!host) {
    throw new Error('SMTP_HOST is missing.');
  }
  const port = readPort('SMTP_PORT', env['SMTP_PORT'] || '587');
  const secure = readSwitch(env, 'SMTP_SECURE', port === 465);
  const requireTls = readSwitch(env, 'SMTP_REQUIRE_TLS', true);
  if (!requireTls && !LOCAL_HOSTS.includes(host)) {
    throw new Error('SMTP_REQUIRE_TLS=false is only allowed for a mail server on this computer.');
  }
  return {
    host,
    port,
    secure,
    requireTls,
    auth: readAuth(env),
    // Most providers only let an account send as itself.
    from: readAddress('MAIL_FROM', env['MAIL_FROM'] || env['SMTP_USER']),
    to: readAddress('MAIL_TO', env['MAIL_TO'] || SITE.email),
  };
}

function readAuth(env: Env): SmtpConfig['auth'] {
  const mode = env['SMTP_AUTH_MODE'] || 'login';
  if (mode === 'none') {
    return undefined;
  }
  if (mode !== 'login') {
    throw new Error('SMTP_AUTH_MODE must be "login" or "none".');
  }
  const user = env['SMTP_USER'];
  const pass = env['SMTP_PASS'];
  if (!user || !pass) {
    throw new Error('SMTP_USER and SMTP_PASS are both needed. A relay needs SMTP_AUTH_MODE=none.');
  }
  return { user, pass };
}

function readSwitch(env: Env, name: string, fallback: boolean): boolean {
  const value = env[name] || String(fallback);
  if (value !== 'true' && value !== 'false') {
    throw new Error(`${name} must be "true" or "false".`);
  }
  return value === 'true';
}

function readAddress(name: string, value = ''): string {
  if (!isEmail(value) || /[<>,;"]/.test(value)) {
    throw new Error(`${name} must be one email address, such as ${SITE.email}.`);
  }
  return value;
}
