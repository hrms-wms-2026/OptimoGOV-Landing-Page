import type { HealthCheckRequest } from '../../../shared/types/health-check.types';
import { scoreHealthCheck } from '../../../shared/utils/health-check-scoring';
import { type FormEmail, firstSeenRows, row } from './layout';

/** From forms/3-health-check-email.txt in the handover. The score is worked out here. */
export function healthCheckEmail(request: HealthCheckRequest): FormEmail {
  const result = scoreHealthCheck(request.services, request.answers);
  if (!result) {
    throw new Error('A Health Check with a missing answer got past validation.');
  }
  return {
    replyTo: request.email,
    subject: `Health Check report: ${request.council}, score ${result.score}/100`,
    text: [
      'New Booking Health Check report',
      '',
      row('Name', `${request.firstName} ${request.lastName}`),
      row('Work email', request.email),
      row('Council', request.council),
      row('Job title', request.jobTitle),
      row('Score', `${result.score}/100 (${result.band.name})`),
      row('Services', request.services.join(', ')),
      '',
      'Quick wins:',
      result.quickWins.map(({ title }) => title).join('; '),
      '',
      'Answers:',
      result.answers.map(({ question, answer }) => `${question.question} = ${answer}`).join(' | '),
      '',
      'Where they came from',
      ...firstSeenRows(request.source),
    ].join('\n'),
  };
}
