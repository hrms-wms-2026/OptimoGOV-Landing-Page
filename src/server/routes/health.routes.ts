import { Router } from 'express';

import type { HealthResponse } from '../../shared/types/api-response.types';
import { setRoute } from '../middleware/request-log';

/** Says that the server can answer. It does not touch mail, so it is safe to call often. */
export function createHealthRouter(): Router {
  const router = Router();
  router.get('/', (_request, response) => {
    setRoute(response, '/api/health');
    const body: HealthResponse = { status: 'ok' };
    response.json(body);
  });
  return router;
}
