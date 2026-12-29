import type { LeadSource } from './lead-source.types';

export type EnquiryTopic =
  | 'General question'
  | 'Pricing quote'
  | 'Tender or RFP'
  | 'Security information'
  | 'Partnering'
  | 'Investor enquiry'
  | 'Support for existing customers';

/** POST /api/forms/enquiry. Draft contract, final in Phase 4. */
export interface EnquiryRequest {
  readonly name: string; // eName
  readonly email: string; // eEmail
  readonly organisation: string; // eOrg
  readonly topic: EnquiryTopic; // eTopic
  readonly message: string; // eMsg
  readonly source: LeadSource;
}
