import { createTransport } from 'nodemailer';

import type { SmtpConfig } from '../config/env';

/** Every email gets its own connection, and every step has a time limit. */
export function createSmtpTransport({ host, port, secure, requireTls, auth }: SmtpConfig) {
  return createTransport({
    host,
    port,
    secure,
    auth,
    requireTLS: requireTls && !secure,
    ignoreTLS: !requireTls,
    tls: { minVersion: 'TLSv1.2', rejectUnauthorized: true },
    connectionTimeout: 5_000,
    greetingTimeout: 5_000,
    socketTimeout: 8_000,
    // An email can never pull in a file or a web address.
    disableFileAccess: true,
    disableUrlAccess: true,
  });
}

export type SmtpTransport = ReturnType<typeof createSmtpTransport>;
