import type { RequestHandler, Response } from 'express';

import type { Logger } from '../observability/logger';
import type { Metrics } from '../observability/metrics';
import { getRequestId } from './request-id';

/** Names what was asked for, from our own lists, because a raw address can hold personal details. */
export function setRoute(response: Response, route: string): void {
  response.locals['route'] = route;
}

/** Notes every answer. Files are only logged when they fail, and are always counted. */
export function requestLog(logger: Logger, metrics: Metrics): RequestHandler {
  return (request, response, next) => {
    const start = performance.now();
    response.once('close', () => {
      const route = String(response.locals['route'] ?? 'other');
      const status = response.statusCode;
      const ms = performance.now() - start;
      metrics.time('http', { route, status }, ms);
      if (route === 'file' && status < 500) {
        return;
      }
      logger[status >= 500 ? 'error' : 'info']('http.answered', {
        requestId: getRequestId(response),
        method: request.method,
        route,
        status,
        durationMs: Math.round(ms),
        ...(response.writableFinished ? {} : { outcome: 'visitor_left' }),
      });
    });
    next();
  };
}
