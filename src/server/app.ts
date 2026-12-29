import express, { type ErrorRequestHandler, type Express } from 'express';

import type { FormDelivery } from './forms/form-delivery';
import { getRequestId, requestId } from './middleware/request-id';
import { createApiRouter } from './routes/api.routes';
import { type PageRouterOptions, createPageRouter } from './routes/page.routes';

export interface AppOptions extends PageRouterOptions {
  readonly delivery: FormDelivery;
}

/** Builds the whole server. It knows nothing about Angular, so tests can run it on its own. */
export function createApp(options: AppOptions): Express {
  const app = express();
  app.disable('x-powered-by');
  app.use(requestId);
  app.use('/api', createApiRouter(options.delivery));
  app.use(createPageRouter(options));
  app.use(pageErrorHandler);
  return app;
}

const pageErrorHandler: ErrorRequestHandler = (error: unknown, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }
  const status = error instanceof Error && 'status' in error ? Number(error.status) : 500;
  const isClientError = status >= 400 && status < 500;
  if (!isClientError) {
    console.error(`[page] request ${getRequestId(response)} failed`, error);
  }
  response
    .status(isClientError ? status : 500)
    .setHeader('Cache-Control', 'no-store')
    .type('text')
    .send(isClientError ? 'Bad request' : 'Something went wrong. Please try again.');
};
