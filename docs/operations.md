# Operations

How to run the server. For releases, going back and incidents, see [release](release.md).

| Need              | How                                                                               |
| ----------------- | --------------------------------------------------------------------------------- |
| Start             | `node dist/optimo-landing/server/server.mjs`, with the settings in `.env.example` |
| Check it is alive | `GET /api/health` answers `{"status":"ok"}`. It does not test mail                |
| Stop              | Send SIGTERM. Open requests finish first, for up to 20 seconds                    |
| Trace a problem   | Every answer has an `X-Request-Id`. Log lines and the email carry the same id     |

## Connect email

1. Copy `.env.example` to `.env` in the folder the server starts in. On a host with a secret store,
   set the same names there instead.
2. Fill in `SMTP_HOST`, `SMTP_USER` and `SMTP_PASS`. Fill in `MAIL_FROM` if the user is not an email
   address, or if the provider wants another sender.
3. Restart. The log says `mail.ready` when the sign-in works, or `mail.check_failed` with a code.
   This check sends nothing.
4. Set `MAIL_TO` to a test mailbox, send each of the three forms once, and check that they arrive.
   Then set it back to `enquiry@optimogov.com`.

| `providerCode`                 | Meaning                                                         |
| ------------------------------ | --------------------------------------------------------------- |
| `EAUTH 535`                    | Wrong user or password, or the provider wants an app password   |
| `EAUTH`                        | The server does not offer a sign-in on this port                |
| `ETLS`                         | No encryption offered, or the certificate cannot be trusted     |
| `EDNS`, `ESOCKET`, `ETIMEDOUT` | Wrong host or port, or the network does not allow outgoing mail |
| `EENVELOPE 5xx`                | The provider does not accept `MAIL_FROM` or `MAIL_TO`           |

Sign-in with OAuth is not built, because no provider has asked for it yet. If ours does, it is added
in `src/server/mail/smtp.transport.ts`.

## Turn on analytics

1. Put the GA4 measurement id in `GA_MEASUREMENT_ID` in `.env`, such as `G-XXXXXXX`.
2. Restart. `server.started` in the log says `"analytics":"on"`.
3. Clear the HTML in the CDN if there is one, because its copies carry the old security headers, which
   keep Google out.
4. Open the site, press Accept, and look for your visit under Realtime in Google Analytics.

Empty the setting and restart to turn it off again.

## What a form answer means

| Outcome in the log | Answer                 | Was it sent?                                                              |
| ------------------ | ---------------------- | ------------------------------------------------------------------------- |
| `accepted`         | 200                    | The mail server took it. That is not proof that it reached the mailbox    |
| `not_configured`   | 503 `mail_unavailable` | No. SMTP is not filled in                                                 |
| `rejected`         | 503 `mail_unavailable` | No. Our settings need fixing                                              |
| `unavailable`      | 503 `mail_unavailable` | No. Usually passes by itself                                              |
| `unknown`          | 503 `mail_unconfirmed` | Perhaps. Look for the request id in the mailbox before asking for another |

A form is sent once and never repeated by the server, because a repeat could arrive twice. Nothing is
stored, so a form that was not sent exists only in the visitor's browser. The page keeps what they
typed and gives the email address. The Health Check PDF downloads either way.

## Logs and metrics

The server writes one line of JSON for each event to its output. A line holds the time, level, event,
environment, release, request id, route, status, duration and outcome. It never holds form contents,
email addresses, raw web addresses, provider messages or credentials.

| Event                                                    | When                                  |
| -------------------------------------------------------- | ------------------------------------- |
| `server.started`, `server.stopping`                      | Start and stop                        |
| `mail.ready`, `mail.not_configured`, `mail.check_failed` | Once after a start                    |
| `form.accepted`, `form.not_sent`                         | For each valid form                   |
| `http.answered`                                          | For each answer, except working files |
| `http.failed`                                            | A fault in our code                   |
| `metrics`                                                | Counts and times, once a minute       |

Suggested alerts, to be agreed with the owner of the monitoring platform:

- `/api/health` does not answer for two minutes.
- Three `form.not_sent` in a row, or any with outcome `rejected`.
- Any `mail.check_failed` after a release.
- More than a few `http.answered` with status 500 or higher in five minutes.
- A jump in `forms{outcome=invalid}` or in status 429, which can mean abuse.

## Common causes

| Symptom                                                  | Cause                                                                       |
| -------------------------------------------------------- | --------------------------------------------------------------------------- |
| The server stops at start with a message about a setting | That setting is invalid. The message names it                               |
| Forms answer 503                                         | See `form.not_sent` in the log, and the tables above                        |
| Forms answer 403                                         | The proxy does not pass on `Host`, or `PUBLIC_ORIGIN` is not the public one |
| Many visitors get 429                                    | `TRUST_PROXY` does not match the proxies in front                           |
| A page answers 404                                       | The address is not in the page registry                                     |
| Pages answer 400                                         | The `Host` does not match `PUBLIC_ORIGIN`                                   |
