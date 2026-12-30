import type { DEMO_REGIONS } from '../data/form-options';
import type { LeadSource } from './lead-source.types';

export type DemoRegion = (typeof DEMO_REGIONS)[number];

/**
 * POST /api/forms/demo. The comments give the field names in the handover email template.
 * The server sets the recipient, subject and time. The browser never sends them.
 */
export interface DemoRequest {
  readonly firstName: string; // dFirst
  readonly lastName: string; // dLast
  readonly email: string; // dEmail
  readonly phone?: string; // dPhone
  readonly organisation: string; // dOrg
  readonly jobTitle?: string; // dRole
  readonly region: DemoRegion; // dRegion
  /** Names of the chosen service areas. */
  readonly solutions: readonly string[]; // solutions
  readonly notes?: string; // dNotes
  readonly source: LeadSource;
}
