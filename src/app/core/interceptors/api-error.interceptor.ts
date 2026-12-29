import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

import type { ApiErrorCode, FormResponse } from '../../../shared/types/api-response.types';

/** What went wrong with a form. "offline" means that no answer came back from our server. */
export type FailureReason = ApiErrorCode | 'offline';

export class ApiFailure extends Error {
  constructor(readonly reason: FailureReason) {
    super(`The API answered: ${reason}`);
  }
}

/** Turns every failed call to our API into an ApiFailure, so pages never read raw HTTP errors. */
export const apiErrorInterceptor: HttpInterceptorFn = (request, next) =>
  request.url.startsWith('/api/')
    ? next(request).pipe(catchError((error: unknown) => throwError(() => toFailure(error))))
    : next(request);

function toFailure(error: unknown): ApiFailure {
  const body: unknown = error instanceof HttpErrorResponse ? error.error : null;
  if (isApiError(body)) {
    return new ApiFailure(body.error.code);
  }
  const answered = error instanceof HttpErrorResponse && error.status > 0;
  return new ApiFailure(answered ? 'unexpected_error' : 'offline');
}

function isApiError(body: unknown): body is Extract<FormResponse, { ok: false }> {
  return typeof body === 'object' && body !== null && 'ok' in body && body.ok === false;
}
