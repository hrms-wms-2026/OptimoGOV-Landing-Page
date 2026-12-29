/** Answers every /api/forms/* route gives. Draft contract, final in Phase 5. */
export type ApiErrorCode =
  | 'invalid_input' // 400
  | 'not_found' // 404
  | 'payload_too_large' // 413
  | 'throttled' // 429
  | 'unexpected_error' // 500
  | 'mail_unavailable'; // 503

export interface FormAccepted {
  readonly ok: true;
  readonly requestId: string;
}

export interface ApiError {
  readonly ok: false;
  readonly requestId: string;
  readonly error: {
    readonly code: ApiErrorCode;
    readonly message: string;
    /** Field name to message, only for invalid_input. */
    readonly fields?: Readonly<Record<string, string>>;
  };
}

export type FormResponse = FormAccepted | ApiError;

export interface HealthResponse {
  readonly status: 'ok';
}
