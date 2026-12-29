# Operations

Covers what exists in Phase 1. Release, rollback and incident steps are added in Phases 6 and 7.

| Need              | How                                                                               |
| ----------------- | --------------------------------------------------------------------------------- |
| Start             | `node dist/optimo-landing/server/server.mjs`, with the settings in `.env.example` |
| Check it is alive | `GET /api/health` answers `{"status":"ok"}`. It does not test mail                |
| Stop              | Send SIGTERM. Open requests finish first                                          |
| Trace a problem   | Every answer has an `X-Request-Id`. Errors are logged with the same id            |

## Common causes

| Symptom                                                  | Cause                                                       |
| -------------------------------------------------------- | ----------------------------------------------------------- |
| The server stops at start with a message about a setting | That setting is invalid. The message names it               |
| Forms answer 503                                         | Mail is not connected yet, which is expected before Phase 5 |
| A page answers 404                                       | It is still `planned` in the page registry                  |
| Pages answer 400                                         | The `Host` does not match `PUBLIC_ORIGIN`                   |
