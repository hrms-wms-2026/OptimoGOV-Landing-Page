import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

import type { RequestHandler } from 'express';
import helmet from 'helmet';

const GOOGLE_SCRIPT = ['https://www.googletagmanager.com'];
/** From https://developers.google.com/tag-platform/security/guides/csp, without advertising. */
const GOOGLE_DATA = [...GOOGLE_SCRIPT, 'https://*.google-analytics.com', 'https://*.google.com'];

/**
 * Security headers for every answer. Google Analytics is only let in when a measurement id is set,
 * and the page itself loads it only after the visitor has accepted.
 */
export function securityHeaders(browserDir: string, analyticsId: string): RequestHandler {
  const scripts = analyticsId ? GOOGLE_SCRIPT : [];
  const data = analyticsId ? GOOGLE_DATA : [];
  const helmetHeaders = helmet({
    contentSecurityPolicy: {
      useDefaults: false,
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", ...inlineScriptHashes(browserDir), ...scripts],
        // Angular puts the styles of a page in the page.
        styleSrc: ["'self'", "'unsafe-inline'"],
        imgSrc: ["'self'", 'data:', ...data],
        connectSrc: ["'self'", ...data],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
        frameAncestors: ["'none'"],
      },
    },
    // Only this host. Other company sites on the same domain make their own choice.
    strictTransportSecurity: { maxAge: 31_536_000, includeSubDomains: false },
    // Search results and shared links may show our pictures.
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  });
  return (request, response, next) => {
    response.setHeader('Permissions-Policy', 'camera=(), geolocation=(), microphone=()');
    helmetHeaders(request, response, next);
  };
}

/** Angular puts a few small scripts in each page. Only those exact scripts may run. */
export function inlineScriptHashes(browserDir: string): readonly string[] {
  const hashes = new Set<string>();
  for (const file of readdirSync(browserDir, { recursive: true, encoding: 'utf8' })) {
    if (!file.endsWith('index.html')) {
      continue;
    }
    const html = readFileSync(join(browserDir, file), 'utf8');
    for (const [, attributes, code] of html.matchAll(/<script([^>]*)>([\s\S]*?)<\/script>/g)) {
      if (!/\ssrc=|json"/.test(attributes)) {
        hashes.add(`'sha256-${createHash('sha256').update(code).digest('base64')}'`);
      }
    }
  }
  return [...hashes].sort();
}
