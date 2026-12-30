import { Router } from 'express';

import { apiErrorHandler, sendApiError } from '../middleware/error-handler';
import { setRoute } from '../middleware/request-log';
import { type FormsRouterOptions, createFormsRouter } from './forms.routes';
import { createHealthRouter } from './health.routes';

/** Everything under /api. It always answers with JSON and is never cached. */
export function createApiRouter(options: FormsRouterOptions): Router {
  const router = Router();
  router.use((_request, response, next) => {
    setRoute(response, '/api/unknown');
    response.setHeader('Cache-Control', 'no-store');
    next();
  });
  router.use('/health', createHealthRouter());
  router.use('/forms', createFormsRouter(options));
  router.use((_request, response) => sendApiError(response, 'not_found'));
  router.use(apiErrorHandler(options.logger));
  return router;
}
