import type { ENQUIRY_TOPICS } from '../data/form-options';
import type { LeadSource } from './lead-source.types';

export type EnquiryTopic = (typeof ENQUIRY_TOPICS)[number];

/** POST /api/forms/enquiry. The comments give the field names in the handover email template. */
export interface EnquiryRequest {
  readonly name: string; // eName
  readonly email: string; // eEmail
  readonly organisation: string; // eOrg
  readonly topic: EnquiryTopic; // eTopic
  readonly message: string; // eMsg
  readonly source: LeadSource;
}
