# Deployment requirements

Vendor-neutral. Nothing here chooses a host, a service level, a database or a queue. Open items
block going live (see [release](release.md)), not building the pages.

## Topology

```text
Visitors ──HTTPS──► CDN + WAF ──TLS──► load balancer (if needed) ──► Node app, one or more copies
                                                                        └──TLS──► SMTP service
Node app ──► central logs, metrics and alerts
```

## What the host must provide

- Node 24.15 or newer in the 24 line. Static-only hosting cannot run the forms.
- One start command: `node dist/optimo-landing/server/server.mjs`, run from the release folder.
  The build output is self-contained, so the server needs no `node_modules`.
- Settings from `.env.example`, with SMTP values from a secret store. A `.env` file in the folder the
  server starts in works too.
- `TRUST_PROXY` set to the number of proxies in front.
- Outgoing access to the SMTP server, normally on port 587.
- `NODE_ENV=production` and `PUBLIC_ORIGIN` set to the public address. The proxy must pass on the
  original `Host`, because other hosts are refused when a page is rendered.
- `GET /api/health` as the liveness check. On SIGTERM the app finishes open requests, for up to
  20 seconds.
- The same build in every environment, with the previous build kept for rollback.

## Edge, cache and log policy

| Content                       | Cache                                                               |
| ----------------------------- | ------------------------------------------------------------------- |
| Hashed JS and CSS             | One year, immutable                                                 |
| HTML                          | Revalidate every time, and clear at the edge on release or rollback |
| Images, fonts, video, sitemap | Revalidate                                                          |
| `/api/*`                      | Never cache                                                         |

- Redirect HTTP to HTTPS and use one public host name.
- Accept traffic to the app only from the CDN or proxy.
- The app allows 20 forms in 15 minutes from one address. Each copy counts for itself, so with more
  than one copy the proxy must set the limit.
- Collect the JSON lines the app writes to its output, described in [operations](operations.md). Logs
  of the proxy must also leave out form contents, email addresses and the query of an address.

## Decisions and owners

Names and dates are to be agreed with the company. None have been confirmed.

| Decision                                                 | Owner role         | Needed by        | Status                                            |
| -------------------------------------------------------- | ------------------ | ---------------- | ------------------------------------------------- |
| Node host and region                                     | IT / DevOps        | Test environment | Open                                              |
| CDN, WAF and TLS certificates                            | IT / Security      | Test environment | Open                                              |
| Domain and DNS control                                   | IT                 | Test environment | Open                                              |
| Expected traffic, availability and recovery targets      | Business / IT      | Test environment | Open                                              |
| Number of copies, and shared rate limit if more than one | DevOps             | Test environment | Open. Start with one unless the targets need more |
| SMTP provider, sign-in method, From address              | IT / Business      | Test environment | Open                                              |
| Sender domain records (SPF, DKIM, DMARC)                 | IT                 | Test environment | Open                                              |
| What happens to leads if mail is down                    | Business           | Test environment | Open. No durable storage is planned               |
| Who can read the enquiry mailbox                         | Business / Privacy | Test environment | Open                                              |
| Monitoring platform, alerts and on-call owner            | DevOps             | Test environment | Open                                              |
| Log retention and redaction                              | Security / Privacy | Test environment | Open                                              |
| GA4 measurement ID                                       | Marketing          | Test environment | Open. Analytics stay off without it               |
