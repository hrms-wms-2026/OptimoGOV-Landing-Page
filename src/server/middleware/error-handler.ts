import type { ErrorRequestHandler, Response } from 'express';

import type { ApiError, ApiErrorCode } from '../../shared/types/api-response.types';
import { type Logger, describeError } from '../observability/logger';
import { getRequestId } from './request-id';

const ERRORS: Record<ApiErrorCode, { status: number; message: string }> = {
  invalid_input: { status: 400, message: 'Please check the form and try again.' },
  forbidden: { status: 403, message: 'Forms can only be sent from our own website.' },
  not_found: { status: 404, message: 'There is nothing at this address.' },
  payload_too_large: { status: 413, message: 'The message is too large.' },
  throttled: { status: 429, message: 'Too many attempts. Please try again shortly.' },
  unexpected_error: { status: 500, message: 'Something went wrong. Please try again.' },
  mail_unavailable: {
    status: 503,
    message: 'We could not send this. Please email enquiry@optimogov.com.',
  },
  mail_unconfirmed: {
    status: 503,
    message: 'We could not confirm that this was sent. Please email enquiry@optimogov.com.',
  },
};

export function sendApiError(
  response: Response,
  code: ApiErrorCode,
  fields?: ApiError['error']['fields'],
): void {
  const { status, message } = ERRORS[code];
  const error = fields ? { code, message, fields } : { code, message };
  const body: ApiError = { ok: false, requestId: getRequestId(response), error };
  response.status(status).json(body);
}

/** Answers API errors with JSON. */
export function apiErrorHandler(logger: Logger): ErrorRequestHandler {
  return handler(logger, (response, status) => {
    if (status === 413) {
      sendApiError(response, 'payload_too_large');
    } else {
      sendApiError(response, status < 500 ? 'invalid_input' : 'unexpected_error');
    }
  });
}

/** Answers page errors with a short text, because the page itself could not be made. */
export function pageErrorHandler(logger: Logger): ErrorRequestHandler {
  return handler(logger, (response, status) => {
    response
      .status(status)
      .setHeader('Cache-Control', 'no-store')
      .type('text')
      .send(status < 500 ? 'Bad request' : 'Something went wrong. Please try again.');
  });
}

function handler(
  logger: Logger,
  answer: (response: Response, status: number) => void,
): ErrorRequestHandler {
  return (error: unknown, _request, response, next) => {
    if (response.headersSent) {
      next(error);
      return;
    }
    // Express and body-parser mark a visitor's mistake with a 4xx status.
    const marked = error instanceof Error && 'status' in error ? Number(error.status) : 500;
    const status = marked >= 400 && marked < 500 ? marked : 500;
    if (status === 500) {
      logger.error('http.failed', {
        requestId: getRequestId(response),
        error: describeError(error),
      });
    }
    answer(response, status);
  };
}
