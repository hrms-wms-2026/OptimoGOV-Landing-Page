# Architecture

One Node process serves everything from one address.

```text
Browser ── GET /page.html ──► Express ──► prerendered Angular HTML
        ── GET /assets/… ───► Express ──► files in dist/optimo-landing/browser
        ── /api/… ──────────► Express ──► health and form routes ──► SMTP
```

## Layers

ESLint enforces these (`eslint/boundaries.js`), and `tests/integration/boundaries.spec.ts` proves
that it does.

| Folder                    | Holds                                   | May import                                                |
| ------------------------- | --------------------------------------- | --------------------------------------------------------- |
| `src/app/features/<name>` | Pages, one folder per area              | its own folder, `core`, `app/shared`, `content`, `shared` |
| `src/app/core`            | App-wide services                       | `content`, `shared`                                       |
| `src/app/shared`          | Reusable UI                             | `core`, `content`, `shared`                               |
| `src/app/layout`          | Header, menus, footer                   | `core`, `app/shared`, `content`, `shared`                 |
| `src/content`             | Page registry, redirects, site facts    | `shared`                                                  |
| `src/shared`              | Types and pure functions for both sides | itself only, no packages                                  |
| `src/server`              | Express, forms, settings                | `content`, `shared`, server packages                      |
| `src/server.ts`           | Joins the two                           | anything in `src`                                         |

App code cannot use `window`, `document` or storage directly, because it also runs on the server.

## Pages

`src/content/page-registry.ts` is the only list of pages. Routes, prerendering, metadata, the
sitemap and the inventory all come from it. `npm run check:pages` compares it with
`docs/source/source-manifest.json`, which was read from the approved handover.

A page marked `planned` has no route and answers 404. When it is marked `foundation` or
`migrated`, a missing component is a type error.

48 of the pages use one layout, `src/app/shared/content-page`. Their text lives in `src/content` and is
loaded only for the page being read, so adding such a page means adding its content, not a component.
The parts every page shares are listed in the [comparison checklist](comparison-checklist.md).

## Requests

1. `/api/*`: never cached, JSON only. An unknown address is a JSON 404.
2. `/index.html` and the addresses of the old website (`src/content/redirects.ts`) move for good to
   their new page. The query is kept.
3. Files. Hashed JS and CSS are cached for a year, everything else is revalidated.
4. A live page answers with its prerendered HTML.
5. Anything else gets the approved 404 page with status 404.

## Forms

The browser and the server share the request types in `src/shared/types`, the choices in
`src/shared/data` and the Health Check scoring in `src/shared/utils`.

1. A form checks its fields, then its API service adds where the visitor came from and posts JSON.
2. `apiErrorInterceptor` turns every failure into one of a few reasons, and `Submission` lets only one
   request go at a time. A thank-you appears only after the server has accepted the form.
3. When sending fails, everything typed stays in place.

On the server a form passes these steps, in `src/server`:

1. `middleware/same-site`: only forms from our own pages. Another website gets 403.
2. `middleware/rate-limit`: 20 forms in 15 minutes from one address, then 429.
3. JSON up to 32 KB, then `validators/forms.validator` checks every field with Zod. Unknown fields,
   line breaks in one-line fields and answers that do not match the chosen services are refused with
   400 and a message for each field.
4. `services/forms.service` fills one of the three templates in `mail/templates`.
5. `mail/email.service` sends it once, to the address in the settings. A visitor can only set the reply
   address. Success is reported only after the mail server has accepted the email.

Email switches itself on when the SMTP settings are filled in. Until then forms answer 503. See
[operations](operations.md) for the outcomes and the logs.

`LeadSourceService` keeps the first page, the referrer without its query and three UTM values in
session storage, and sends them only with a form.

## Security headers

`middleware/security-headers.ts` sets them for every answer. The content policy allows our own files
and the exact small scripts Angular puts in the built pages, whose hashes are read at start-up. Google
is allowed only when `GA_MEASUREMENT_ID` is set. `ng serve` runs without these headers, because its live
reload needs scripts the policy forbids.

## Health Check

Questions, services and score bands are data in `src/shared/data/health-check-questions.ts`. The score is
never sent: the server works it out again from the answers. `HealthCheckStore` holds one visitor's
progress and forgets it when they leave. The PDF is made in the browser, and its library is fetched
only when a visitor downloads the report. The download does not depend on the email.

## Regions

Pages are written and prerendered in Australian English. When a visitor picks another region,
`RegionService` rewrites the text already on the page from the rules in
`src/content/regions/regional-wording.ts`. The address stays the same, and picking Australia puts the
original words back. Mark text that must never change with `data-keep-wording`.

## Consent and analytics

GA4 loads only when `GA_MEASUREMENT_ID` is set on the server and the visitor has accepted cookies. The
pages are built in advance, so after a yes the browser asks `/api/settings` for the id. While it is
empty, nothing is loaded.

The answer is kept in the visitor's browser. "Cookie settings" in the footer shows the banner again.
When a visitor takes back a yes, `AnalyticsService` removes the GA4 cookies and loads the page again,
because a script cannot be unloaded. Another tab that is already open follows at its next full load.
