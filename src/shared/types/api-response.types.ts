/** Answers every /api/forms/* route gives. */
export type ApiErrorCode =
  | 'invalid_input' // 400
  | 'forbidden' // 403, sent from another website
  | 'not_found' // 404
  | 'payload_too_large' // 413
  | 'throttled' // 429
  | 'unexpected_error' // 500
  | 'mail_unavailable' // 503, not sent
  | 'mail_unconfirmed'; // 503, it may or may not have been sent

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

export interface SettingsResponse {
  /** GA4 measurement id. Empty while analytics are off. */
  readonly analyticsId: string;
}
