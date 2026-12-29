import type { LeadSource } from './lead-source.types';

export type HealthCheckServiceId =
  'halls' | 'rooms' | 'sport' | 'parks' | 'events' | 'courses' | 'arts' | 'waste';

/** Position of the chosen answer, in the order the question lists them. */
export type AnswerIndex = 0 | 1 | 2 | 3;

/**
 * POST /api/forms/health-check. The comments give the field names in the handover email template.
 * It carries answers only. The server works out the score, band and quick wins itself.
 */
export interface HealthCheckRequest {
  readonly firstName: string; // firstname
  readonly lastName: string; // lastname
  readonly email: string; // email
  readonly council: string; // company
  readonly jobTitle?: string; // jobtitle
  readonly services: readonly HealthCheckServiceId[];
  readonly answers: Readonly<Record<string, AnswerIndex>>;
  readonly source: LeadSource;
}
