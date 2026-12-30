import type { DemoRequest } from '../../../shared/types/demo.types';
import { type FormEmail, row, sourceRows } from './layout';

/** From forms/1-demo-request-email.txt in the handover. */
export function demoEmail(request: DemoRequest, sentAt: Date): FormEmail {
  return {
    replyTo: request.email,
    subject: `Demo request: ${request.organisation}, ${request.region}`,
    text: [
      'New demo request',
      '',
      row('Name', `${request.firstName} ${request.lastName}`),
      row('Work email', request.email),
      row('Phone', request.phone),
      row('Organisation', request.organisation),
      row('Job title', request.jobTitle),
      row('Region', request.region),
      row('Wants to see', request.solutions.join(', ')),
      row('Notes', request.notes),
      ...sourceRows(request.source, sentAt),
    ].join('\n'),
  };
}
