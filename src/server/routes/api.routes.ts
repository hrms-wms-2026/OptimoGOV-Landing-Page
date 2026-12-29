import express, { type ErrorRequestHandler, type Response, Router } from 'express';

import type {
  ApiError,
  ApiErrorCode,
  FormAccepted,
  HealthResponse,
} from '../../shared/types/api-response.types';
import { DeliveryUnavailableError, FORM_NAMES, type FormDelivery } from '../forms/form-delivery';
import { getRequestId } from '../middleware/request-id';

const MAX_BODY = '32kb';

const ERRORS: Record<ApiErrorCode, { status: number; message: string }> = {
  invalid_input: { status: 400, message: 'Please check the form and try again.' },
  not_found: { status: 404, message: 'There is nothing at this address.' },
  payload_too_large: { status: 413, message: 'The message is too large.' },
  throttled: { status: 429, message: 'Too many attempts. Please try again shortly.' },
  unexpected_error: { status: 500, message: 'Something went wrong. Please try again.' },
  mail_unavailable: {
    status: 503,
    message: 'We could not send this. Please email enquiry@optimogov.com.',
  },
};

function sendError(response: Response, code: ApiErrorCode): void {
  const { status, message } = ERRORS[code];
  const body: ApiError = { ok: false, requestId: getRequestId(response), error: { code, message } };
  response.status(status).json(body);
}

export function createApiRouter(delivery: FormDelivery): Router {
  const router = Router();

  router.use((_request, response, next) => {
    response.setHeader('Cache-Control', 'no-store');
    next();
  });

  router.get('/health', (_request, response) => {
    const body: HealthResponse = { status: 'ok' };
    response.json(body);
  });

  for (const form of FORM_NAMES) {
    router.post(
      `/forms/${form}`,
      express.json({ limit: MAX_BODY, strict: true }),
      async (request, response) => {
        const body: unknown = request.body;
        if (typeof body !== 'object' || body === null || Array.isArray(body)) {
          sendError(response, 'invalid_input');
          return;
        }
        const requestId = getRequestId(response);
        await delivery.deliver({ form, requestId, body });
        const accepted: FormAccepted = { ok: true, requestId };
        response.json(accepted);
      },
    );
  }

  router.use((_request, response) => sendError(response, 'not_found'));
  router.use(apiErrorHandler);
  return router;
}

const apiErrorHandler: ErrorRequestHandler = (error: unknown, _request, response, next) => {
  if (response.headersSent) {
    next(error);
    return;
  }
  const code = errorCode(error);
  if (code === 'unexpected_error') {
    // The request body is never logged, because it holds personal details.
    console.error(`[api] request ${getRequestId(response)} failed`, error);
  }
  sendError(response, code);
};

function errorCode(error: unknown): ApiErrorCode {
  if (error instanceof DeliveryUnavailableError) {
    return 'mail_unavailable';
  }
  // body-parser marks its own errors with an HTTP status.
  const status = error instanceof Error && 'status' in error ? Number(error.status) : 500;
  if (status === 413) {
    return 'payload_too_large';
  }
  return status >= 400 && status < 500 ? 'invalid_input' : 'unexpected_error';
}
