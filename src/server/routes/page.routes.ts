import { existsSync } from 'node:fs';
import { join } from 'node:path';

import express, { type RequestHandler, Router } from 'express';

import type { Redirect } from '../../content/redirects';
import { setRoute } from '../middleware/request-log';

export interface PageRouterOptions {
  /** Folder that holds the built browser files. */
  readonly browserDir: string;
  /** True for an address the page registry says is live. */
  readonly isPage: (path: string) => boolean;
  /** Addresses of the old website. */
  readonly redirects: readonly Redirect[];
  /** Answers with the prerendered page. */
  readonly renderPage: RequestHandler;
}

const REVALIDATE = 'public, max-age=0, must-revalidate';
const IMMUTABLE = 'public, max-age=31536000, immutable';
/** Files whose name changes whenever their content does, such as chunk-XRZuXhCq.js. */
const HASHED_FILE = /-[A-Za-z0-9_]{8}\.(?:js|css)$/;

export function createPageRouter(options: PageRouterOptions): Router {
  const { browserDir, isPage, redirects, renderPage } = options;
  const moved = new Map([['/index.html', '/']]);
  for (const { from, to } of redirects) {
    if (to) moved.set(from.replace(/\/$/, ''), to);
  }
  const router = Router({ caseSensitive: true, strict: true });

  router.use((request, response, next) => {
    const target = moved.get(request.path.replace(/(?<=.)\/$/, ''));
    if (target === undefined || (request.method !== 'GET' && request.method !== 'HEAD')) {
      next();
      return;
    }
    setRoute(response, 'redirect');
    response.setHeader('Cache-Control', REVALIDATE);
    // Campaign details in the query are kept.
    const query = request.originalUrl.indexOf('?');
    response.redirect(301, query === -1 ? target : target + request.originalUrl.slice(query));
  });

  // HTML never leaves through this handler, or a build file could bypass the 404 rules below.
  const files = express.static(browserDir, {
    index: false,
    redirect: false,
    setHeaders: (response, path) => {
      response.locals['route'] = 'file';
      response.setHeader('Cache-Control', HASHED_FILE.test(path) ? IMMUTABLE : REVALIDATE);
    },
  });
  router.use((request, response, next) => {
    if (/\.html?(?:\/|$)/i.test(decodedPath(request.path))) {
      next();
    } else {
      files(request, response, next);
    }
  });

  router.use((request, response, next) => {
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      response.setHeader('Allow', 'GET, HEAD');
      response.status(405).type('text').send('Method not allowed');
      return;
    }
    if (isPage(request.path)) {
      setRoute(response, request.path);
      response.setHeader('Cache-Control', REVALIDATE);
      renderPage(request, response, next);
      return;
    }
    next();
  });

  router.use((request, response, next) => {
    setRoute(response, 'not-found');
    response.status(404).setHeader('Cache-Control', REVALIDATE);
    const page = join(browserDir, '404.html', 'index.html');
    if (existsSync(page)) {
      response.sendFile(
        page,
        { acceptRanges: false, cacheControl: false, etag: false, lastModified: false },
        (error) => {
          if (error) next(error);
        },
      );
    } else {
      // "ng serve" has no prerendered files, so Angular draws the page itself.
      renderPage(request, response, next);
    }
  });

  return router;
}

function decodedPath(path: string): string {
  try {
    return decodeURIComponent(path);
  } catch {
    return path;
  }
}
