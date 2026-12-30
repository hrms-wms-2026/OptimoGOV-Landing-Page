import type { RequestHandler } from 'express';

import type { FormAccepted } from '../../shared/types/api-response.types';
import { MailError } from '../mail/email.service';
import { sendApiError } from '../middleware/error-handler';
import { getRequestId } from '../middleware/request-id';
import type { Logger } from '../observability/logger';
import type { Metrics } from '../observability/metrics';
import type { FormsService } from '../services/forms.service';
import { type FormName, parseForm } from '../validators/forms.validator';

export interface FormsControllerOptions {
  readonly forms: FormsService;
  readonly logger: Logger;
  readonly metrics: Metrics;
}

/** Checks one form, sends it, and says yes only when the mail server has accepted it. */
export function createFormHandler(
  form: FormName,
  { forms, logger, metrics }: FormsControllerOptions,
): RequestHandler {
  return async (request, response) => {
    const requestId = getRequestId(response);
    const parsed = parseForm(form, request.body);
    if (!parsed.ok) {
      metrics.count('forms', { form, outcome: 'invalid' });
      sendApiError(response, 'invalid_input', parsed.fields);
      return;
    }

    const start = performance.now();
    try {
      await forms.submit(form, parsed.payload, requestId);
    } catch (error) {
      if (!(error instanceof MailError)) {
        throw error;
      }
      const { outcome, providerCode } = error;
      metrics.count('forms', { form, outcome });
      logger.error('form.not_sent', {
        requestId,
        form,
        outcome,
        providerCode,
        durationMs: Math.round(performance.now() - start),
      });
      sendApiError(response, outcome === 'unknown' ? 'mail_unconfirmed' : 'mail_unavailable');
      return;
    }

    metrics.count('forms', { form, outcome: 'accepted' });
    logger.info('form.accepted', {
      requestId,
      form,
      durationMs: Math.round(performance.now() - start),
    });
    const accepted: FormAccepted = { ok: true, requestId };
    response.json(accepted);
  };
}
