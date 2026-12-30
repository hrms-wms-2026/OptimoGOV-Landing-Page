import type { RequestHandler } from 'express';

import { sendApiError } from './error-handler';

/** Refuses forms that another website sends from a visitor's browser. */
export function sameSiteOnly(allowedHosts: readonly string[]): RequestHandler {
  return (request, response, next) => {
    const { host, origin } = request.headers;
    const sender = origin && URL.canParse(origin) ? new URL(origin) : null;
    const allowed =
      allowedHosts.includes(hostname(host)) &&
      // A browser always names the sender of a POST. Our own tests and monitors do not.
      (origin === undefined || (sender !== null && allowedHosts.includes(sender.hostname))) &&
      request.headers['sec-fetch-site'] !== 'cross-site';
    if (allowed) {
      next();
    } else {
      sendApiError(response, 'forbidden');
    }
  };
}

function hostname(host = ''): string {
  return URL.canParse(`http://${host}`) ? new URL(`http://${host}`).hostname : '';
}
