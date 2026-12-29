/**
 * A mail server for tests. It keeps what it gets and passes nothing on.
 *
 * Run on its own ("node tests/mail-server.ts 2525 2526"), it takes mail on the first port and lists
 * what arrived on the second.
 */
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { text } from 'node:stream/consumers';

import { SMTPServer, type SMTPServerOptions } from 'smtp-server';

export interface ReceivedMail {
  readonly from: string;
  readonly to: readonly string[];
  readonly headers: Readonly<Record<string, string>>;
  readonly text: string;
}

export async function startMailServer(options: SMTPServerOptions = {}, port = 0) {
  const mails: ReceivedMail[] = [];
  const server = new SMTPServer({
    authOptional: true,
    disabledCommands: ['STARTTLS'],
    logger: false,
    onData(stream, session, callback) {
      text(stream).then((raw) => {
        const { mailFrom, rcptTo } = session.envelope;
        mails.push({
          from: mailFrom ? mailFrom.address : '',
          to: rcptTo.map(({ address }) => address),
          ...readMail(raw),
        });
        callback();
      }, callback);
    },
    ...options,
  });
  // A test that breaks the connection on purpose is not a failure of this server.
  server.on('error', () => undefined);
  await new Promise<void>((resolve) => server.listen(port, '127.0.0.1', resolve));
  return {
    mails,
    port: (server.server.address() as AddressInfo).port,
    stop: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

function readMail(raw: string): Pick<ReceivedMail, 'headers' | 'text'> {
  const end = raw.indexOf('\r\n\r\n');
  const lines = raw
    .slice(0, end)
    .replace(/\r\n[ \t]+/g, ' ')
    .split('\r\n');
  const headers = Object.fromEntries(
    lines.map((line) => [
      line.slice(0, line.indexOf(':')).toLowerCase(),
      line.slice(line.indexOf(':') + 2),
    ]),
  );
  const body = raw.slice(end + 4).replaceAll('\r\n', '\n');
  const quoted = headers['content-transfer-encoding'] === 'quoted-printable';
  return { headers, text: (quoted ? fromQuotedPrintable(body) : body).trimEnd() };
}

function fromQuotedPrintable(body: string): string {
  const bytes = body
    .replaceAll('=\n', '')
    .replace(/=([\dA-F]{2})/g, (_match, hex: string) => String.fromCharCode(parseInt(hex, 16)));
  return Buffer.from(bytes, 'latin1').toString('utf8');
}

if (import.meta.main) {
  const [mailPort, listPort] = process.argv.slice(2).map(Number);
  const { mails } = await startMailServer({}, mailPort);
  createServer((_request, response) => {
    response.setHeader('Content-Type', 'application/json').end(JSON.stringify(mails));
  }).listen(listPort, '127.0.0.1');
}
