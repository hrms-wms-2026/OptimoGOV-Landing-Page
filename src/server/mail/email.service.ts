import type { MailConfig, SmtpConfig } from '../config/env';
import { type SmtpTransport, createSmtpTransport } from './smtp.transport';
import type { FormEmail } from './templates/layout';

/**
 * not_configured: SMTP is not filled in.
 * rejected: the mail server said no, or could not be trusted.
 * unavailable: it could not be reached. Nothing was sent.
 * unknown: the email was handed over but no answer came, so it may or may not arrive.
 */
export type MailFailure = 'not_configured' | 'rejected' | 'unavailable' | 'unknown';

/** Holds only safe facts. The provider's own message can contain addresses, so it stays out. */
export class MailError extends Error {
  readonly outcome: MailFailure;
  readonly providerCode: string;

  constructor(outcome: MailFailure, providerCode = '') {
    super(`Mail: ${outcome}`);
    this.outcome = outcome;
    this.providerCode = providerCode;
  }
}

/** The one way an email leaves this server. */
export interface EmailService {
  /** Resolves only when the mail server has accepted the email. It never tries twice. */
  send(email: FormEmail, requestId: string): Promise<void>;
}

/** Longest a visitor waits, whatever the mail server does. */
const DEADLINE = 15_000;

export class SmtpEmailService implements EmailService {
  private readonly config: SmtpConfig;
  private readonly transport: SmtpTransport;
  private readonly deadline: number;

  constructor(config: SmtpConfig, deadline = DEADLINE) {
    this.config = config;
    this.transport = createSmtpTransport(config);
    this.deadline = deadline;
  }

  async send(email: FormEmail, requestId: string): Promise<void> {
    const { from, to } = this.config;
    const sending = this.transport
      .sendMail({
        from: { name: 'OptimoGov website', address: from },
        to: { name: '', address: to },
        replyTo: { name: '', address: email.replyTo },
        subject: email.subject,
        text: email.text,
        headers: { 'X-Request-Id': requestId },
      })
      .catch((error: unknown) => {
        throw toMailError(error);
      });
    await this.inTime(sending);
  }

  /** Signs in without sending anything, to show at start-up whether the settings work. */
  async check(): Promise<void> {
    try {
      await this.transport.verify();
    } catch (error) {
      throw toMailError(error);
    }
  }

  private async inTime(sending: Promise<unknown>): Promise<void> {
    let timer: NodeJS.Timeout | undefined;
    const late = new Promise<never>((_resolve, reject) => {
      timer = setTimeout(() => reject(new MailError('unknown', 'DEADLINE')), this.deadline);
    });
    try {
      await Promise.race([sending, late]);
    } finally {
      clearTimeout(timer);
      // The slower one may still fail later, and nobody is listening any more.
      sending.catch(() => undefined);
    }
  }
}

/** Used until SMTP is filled in, so that no visitor is told a lost message was sent. */
class MissingEmailService implements EmailService {
  send(): Promise<void> {
    return Promise.reject(new MailError('not_configured'));
  }
}

/** Keeps emails in memory for tests and local work. It sends nothing. */
export class MockEmailService implements EmailService {
  readonly emails: FormEmail[] = [];

  send(email: FormEmail): Promise<void> {
    this.emails.push(email);
    return Promise.resolve();
  }
}

export function createEmailService(config: MailConfig): EmailService {
  switch (config.mode) {
    case 'smtp':
      return new SmtpEmailService(config.smtp);
    case 'mock':
      return new MockEmailService();
    case 'off':
      return new MissingEmailService();
  }
}

/** Turns what Nodemailer reports into one of our outcomes. In doubt, the outcome is unknown. */
function toMailError(error: unknown): MailError {
  const { code, originalCode, responseCode, timeoutType } = error as Record<string, unknown>;
  const name = typeof code === 'string' && /^E[A-Z\d]+$/.test(code) ? code : 'UNKNOWN';
  if (typeof responseCode === 'number') {
    // The mail server gave a clear answer. 4xx means "not now", 5xx means "no".
    return new MailError(
      responseCode < 500 ? 'unavailable' : 'rejected',
      `${name} ${responseCode}`,
    );
  }
  if (name === 'ETLS' || /CERT|SIGNED|SSL/.test(String(originalCode))) {
    return new MailError('rejected', 'ETLS');
  }
  const neverConnected =
    name === 'EDNS' ||
    (typeof originalCode === 'string' && NO_CONNECTION.includes(originalCode)) ||
    (typeof timeoutType === 'string' && timeoutType !== 'SOCKET_TIMEOUT');
  return new MailError(neverConnected ? 'unavailable' : 'unknown', name);
}

const NO_CONNECTION = ['ECONNREFUSED', 'EHOSTUNREACH', 'ENETUNREACH', 'ENOTFOUND', 'EAI_AGAIN'];
