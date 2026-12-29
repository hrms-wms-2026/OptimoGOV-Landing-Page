import type { DemoRequest } from '../../shared/types/demo.types';
import type { EnquiryRequest } from '../../shared/types/enquiry.types';
import type { HealthCheckRequest } from '../../shared/types/health-check.types';

export interface FormPayloads {
  readonly demo: DemoRequest;
  readonly enquiry: EnquiryRequest;
  readonly 'health-check': HealthCheckRequest;
}

export type FormName = keyof FormPayloads;

export const FORM_NAMES = [
  'demo',
  'enquiry',
  'health-check',
] as const satisfies readonly FormName[];

export interface FormSubmission {
  readonly form: FormName;
  readonly requestId: string;
  /** Not validated yet. The Zod schemas that turn it into a FormPayloads value come in Phase 5. */
  readonly body: unknown;
}

/** Thrown when a submission cannot be handed on. The visitor is told to try again or email us. */
export class DeliveryUnavailableError extends Error {}

/** The one way a form leaves this server. SMTP implements it in Phase 5. */
export interface FormDelivery {
  deliver(submission: FormSubmission): Promise<void>;
}

/** Used until mail is configured, so that no visitor is told a lost message was sent. */
export class UnavailableDelivery implements FormDelivery {
  deliver(): Promise<void> {
    return Promise.reject(new DeliveryUnavailableError('Mail is not configured.'));
  }
}

/** Keeps submissions in memory for tests and local development. It sends nothing. */
export class MockDelivery implements FormDelivery {
  readonly submissions: FormSubmission[] = [];

  deliver(submission: FormSubmission): Promise<void> {
    this.submissions.push(submission);
    return Promise.resolve();
  }
}
