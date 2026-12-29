import { type AddressInfo, connect, createServer } from 'node:net';

import type { SMTPServerOptions } from 'smtp-server';
import { afterEach, describe, expect, it } from 'vitest';

import { type SmtpConfig, readConfig } from '../../src/server/config/env';
import { SmtpEmailService, createEmailService } from '../../src/server/mail/email.service';
import { startMailServer } from '../mail-server';

const EMAIL = {
  replyTo: 'sam@example.gov.au',
  subject: 'Demo request: Māori & Co, New Zealand',
  text: 'New demo request\n\nName:              Zoë',
};

let stops: (() => unknown)[] = [];
afterEach(async () => {
  await Promise.all(stops.map((stop) => stop()));
  stops = [];
});

async function mailServer(options?: SMTPServerOptions) {
  const server = await startMailServer(options);
  stops.push(server.stop);
  return server;
}

/** Settings as they come from .env. */
function settings(port: number, env: Record<string, string> = {}): SmtpConfig {
  const { mail } = readConfig({
    SMTP_HOST: '127.0.0.1',
    SMTP_PORT: String(port),
    SMTP_REQUIRE_TLS: 'false',
    SMTP_USER: 'website@optimogov.com',
    SMTP_PASS: 'test',
    ...env,
  });
  if (mail.mode !== 'smtp') {
    throw new Error('SMTP should be on.');
  }
  return mail.smtp;
}

const relay = { SMTP_AUTH_MODE: 'none', MAIL_FROM: 'website@optimogov.com' };

describe('sending an email', () => {
  it('signs in and sends to the fixed address, with the visitor as reply address', async () => {
    const signedIn: unknown[] = [];
    const server = await mailServer({
      authOptional: false,
      allowInsecureAuth: true,
      onAuth(auth, _session, callback) {
        signedIn.push([auth.username, auth.password]);
        callback(null, { user: 'website' });
      },
    });
    await new SmtpEmailService(settings(server.port)).send(EMAIL, 'request-1');

    expect(signedIn).toEqual([['website@optimogov.com', 'test']]);
    expect(server.mails).toHaveLength(1);
    const [mail] = server.mails;
    expect(mail).toMatchObject({
      from: 'website@optimogov.com',
      to: ['enquiry@optimogov.com'],
      headers: {
        from: 'OptimoGov website <website@optimogov.com>',
        to: 'enquiry@optimogov.com',
        'reply-to': 'sam@example.gov.au',
        'x-request-id': 'request-1',
      },
      text: EMAIL.text,
    });
    expect(mail.headers).not.toHaveProperty('bcc');
  });

  it('works with a relay that needs no sign-in', async () => {
    const server = await mailServer();
    await new SmtpEmailService(settings(server.port, relay)).send(EMAIL, 'x');
    expect(server.mails).toHaveLength(1);
  });
});

describe('when an email is not sent', () => {
  const refuse = (responseCode: number) =>
    Object.assign(new Error('secret detail sam@example.gov.au'), { responseCode });

  it.each([
    [
      'the sign-in is wrong',
      { allowInsecureAuth: true, onAuth: (_auth, _session, done) => done(refuse(535)) },
      'rejected',
      'EAUTH 535',
    ],
    [
      'the address is refused',
      { ...signIn(), onRcptTo: (_address, _session, done) => done(refuse(550)) },
      'rejected',
      'EENVELOPE 550',
    ],
    [
      'the server is busy',
      { ...signIn(), onMailFrom: (_address, _session, done) => done(refuse(451)) },
      'unavailable',
      'EENVELOPE 451',
    ],
    [
      'the email is refused',
      {
        ...signIn(),
        onData: (stream, _session, done) => stream.resume().on('end', () => done(refuse(554))),
      },
      'rejected',
      'EMESSAGE 554',
    ],
  ] satisfies [string, SMTPServerOptions, string, string][])(
    'says so when %s',
    async (_name, options, outcome, providerCode) => {
      const server = await mailServer(options);
      const error = await failure(settings(server.port));
      expect(error).toMatchObject({ outcome, providerCode });
      expect(String(error)).not.toContain('secret');
    },
  );

  it('does not trust a mail server without a proper certificate', async () => {
    const server = await mailServer({ ...signIn(), disabledCommands: [] });
    const error = await failure(settings(server.port, { SMTP_REQUIRE_TLS: 'true' }));
    expect(error).toMatchObject({ outcome: 'rejected', providerCode: 'ETLS' });
  });

  it('does not send without encryption when the server offers none', async () => {
    const server = await mailServer(signIn());
    const error = await failure(settings(server.port, { SMTP_REQUIRE_TLS: 'true' }));
    expect(error).toMatchObject({ outcome: 'rejected' });
    expect(server.mails).toHaveLength(0);
  });

  it('knows that nothing was sent when the server cannot be reached', async () => {
    const closed = createServer().listen(0);
    const { port } = closed.address() as AddressInfo;
    await new Promise((resolve) => closed.close(resolve));
    expect(await failure(settings(port))).toMatchObject({ outcome: 'unavailable' });
  });

  it('admits that it does not know when the connection breaks after the email', async () => {
    const server = await mailServer({
      ...signIn(),
      onData: (stream) => stream.resume().on('end', () => connections.at(-1)?.destroy()),
    });
    const connections: { destroy: () => void }[] = [];
    // Reach the raw connection through a small proxy, so that it can be cut.
    const proxy = createServer((socket) => {
      connections.push(socket);
      const inner = connect(server.port, '127.0.0.1');
      socket.pipe(inner).pipe(socket);
      socket.on('error', () => inner.destroy()).on('close', () => inner.destroy());
    }).listen(0);
    stops.push(() => proxy.close());
    const { port } = proxy.address() as AddressInfo;
    expect(await failure(settings(port))).toMatchObject({ outcome: 'unknown' });
  });

  it('stops waiting at the deadline and does not try again', async () => {
    let tries = 0;
    const server = await mailServer({
      ...signIn(),
      onData: (stream) => {
        tries++;
        stream.resume();
      },
    });
    expect(await failure(settings(server.port), 300)).toMatchObject({
      outcome: 'unknown',
      providerCode: 'DEADLINE',
    });
    expect(tries).toBe(1);
  });

  it('fails clearly until SMTP is filled in', async () => {
    const service = createEmailService(readConfig({}).mail);
    await expect(service.send(EMAIL, 'x')).rejects.toMatchObject({ outcome: 'not_configured' });
  });

  function signIn(): SMTPServerOptions {
    return { allowInsecureAuth: true, onAuth: (_auth, _session, done) => done(null, { user: 1 }) };
  }

  async function failure(config: SmtpConfig, deadline?: number): Promise<unknown> {
    try {
      await new SmtpEmailService(config, deadline).send(EMAIL, 'x');
    } catch (error) {
      return error;
    }
    throw new Error('The email was sent.');
  }
});

describe('the check at start-up', () => {
  it('signs in without sending an email', async () => {
    const server = await mailServer();
    await new SmtpEmailService(settings(server.port, relay)).check();
    expect(server.mails).toHaveLength(0);
  });
});
