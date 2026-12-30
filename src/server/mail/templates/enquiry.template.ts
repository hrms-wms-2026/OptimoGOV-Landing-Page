import type { EnquiryRequest } from '../../../shared/types/enquiry.types';
import { type FormEmail, row, sourceRows } from './layout';

/** From forms/2-enquiry-email.txt in the handover. */
export function enquiryEmail(request: EnquiryRequest, sentAt: Date): FormEmail {
  return {
    replyTo: request.email,
    subject: `Enquiry (${request.topic}): ${request.organisation}`,
    text: [
      'New enquiry',
      '',
      row('Name', request.name),
      row('Work email', request.email),
      row('Organisation', request.organisation),
      row('Topic', request.topic),
      '',
      'Message:',
      request.message,
      ...sourceRows(request.source, sentAt),
    ].join('\n'),
  };
}
