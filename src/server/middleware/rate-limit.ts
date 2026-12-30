import type { RequestHandler } from 'express';
import { rateLimit } from 'express-rate-limit';

import { sendApiError } from './error-handler';

/** Enough for a whole council office behind one address, and too few to flood the mailbox. */
export const FORM_LIMIT = { attempts: 20, minutes: 15 } as const;

/**
 * Limits how often one address can send forms. The count lives in this process, so with more than
 * one copy of the server the limit must be set at the proxy too.
 */
export function formRateLimit(): RequestHandler {
  return rateLimit({
    limit: FORM_LIMIT.attempts,
    windowMs: FORM_LIMIT.minutes * 60_000,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    handler: (_request, response) => sendApiError(response, 'throttled'),
  });
}
