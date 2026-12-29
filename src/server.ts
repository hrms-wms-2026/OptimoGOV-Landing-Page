import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import type { RequestHandler } from 'express';
import { join } from 'node:path';

import { ROUTED_PAGES } from './content/page-registry';
import { createApp } from './server/app';
import { readConfig } from './server/config/env';
import { MockDelivery, UnavailableDelivery } from './server/forms/form-delivery';

const config = readConfig(process.env);
const angular = new AngularNodeAppEngine({ allowedHosts: config.allowedHosts });
const livePaths = new Set<string>(
  ROUTED_PAGES.filter((page) => page.id !== 'not-found').map((page) => page.path),
);

const renderPage: RequestHandler = (request, response, next) => {
  angular
    .handle(request)
    .then((result) => (result ? writeResponseToNodeResponse(result, response) : next()))
    .catch(next);
};

const app = createApp({
  browserDir: join(import.meta.dirname, '../browser'),
  isPage: (path) => livePaths.has(path),
  renderPage,
  delivery: config.formsMode === 'mock' ? new MockDelivery() : new UnavailableDelivery(),
});

if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const server = app.listen(config.port, (error) => {
    if (error) {
      throw error;
    }
    console.log(`OptimoGov is running on http://localhost:${config.port}`);
  });

  // Finish open requests before stopping, so a release does not cut a visitor off.
  for (const signal of ['SIGTERM', 'SIGINT'] as const) {
    process.once(signal, () => {
      server.close(() => process.exit(0));
      setTimeout(() => process.exit(1), 10_000).unref();
    });
  }
}

/** Used by the Angular CLI while it builds and serves the site. */
export const reqHandler = createNodeRequestHandler(app);
