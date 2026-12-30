import { Router } from 'express';

import type { SettingsResponse } from '../../shared/types/api-response.types';
import { setRoute } from '../middleware/request-log';

/** Settings the browser may know. The pages are built in advance, so they cannot hold them. */
export function createSettingsRouter(analyticsId: string): Router {
  const router = Router();
  router.get('/', (_request, response) => {
    setRoute(response, '/api/settings');
    const body: SettingsResponse = { analyticsId };
    response.json(body);
  });
  return router;
}
