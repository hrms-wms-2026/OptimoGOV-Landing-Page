import express, { Router } from 'express';

import { type FormsControllerOptions, createFormHandler } from '../controllers/forms.controller';
import { formRateLimit } from '../middleware/rate-limit';
import { setRoute } from '../middleware/request-log';
import { sameSiteOnly } from '../middleware/same-site';
import { FORM_NAMES } from '../validators/forms.validator';

const MAX_BODY = '32kb';

export interface FormsRouterOptions extends FormsControllerOptions {
  readonly allowedHosts: readonly string[];
}

export function createFormsRouter(options: FormsRouterOptions): Router {
  const router = Router();
  // One limit for the three forms together, counted before the body is read.
  const guards = [sameSiteOnly(options.allowedHosts), formRateLimit()];

  for (const form of FORM_NAMES) {
    router.post(
      `/${form}`,
      (_request, response, next) => {
        setRoute(response, `/api/forms/${form}`);
        next();
      },
      ...guards,
      express.json({ limit: MAX_BODY, strict: true }),
      createFormHandler(form, options),
    );
  }
  return router;
}
