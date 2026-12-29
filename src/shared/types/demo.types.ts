import type { LeadSource } from './lead-source.types';

export type DemoRegion =
  'Australia' | 'New Zealand' | 'United Kingdom' | 'Ireland' | 'United States' | 'Canada';

/**
 * POST /api/forms/demo. Draft contract, final in Phase 4.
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
  readonly solutions: readonly string[]; // solutions
  readonly notes?: string; // dNotes
  readonly source: LeadSource;
}
