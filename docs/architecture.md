# Architecture

One Node process serves everything from one address.

```text
Browser ── GET /page.html ──► Express ──► prerendered Angular HTML
        ── GET /assets/… ───► Express ──► files in dist/optimo-landing/browser
        ── /api/… ──────────► Express ──► health and form routes ──► FormDelivery (SMTP in Phase 5)
```

## Layers

ESLint enforces these (`eslint/boundaries.js`), and `tests/integration/boundaries.spec.ts` proves
that it does.

| Folder                     | Holds                                   | May import                                                |
| -------------------------- | --------------------------------------- | --------------------------------------------------------- |
| `src/app/features/<name>`  | Pages, one folder per area              | its own folder, `core`, `app/shared`, `content`, `shared` |
| `src/app/core`             | App-wide services                       | `content`, `shared`                                       |
| `src/app/shared`           | Reusable UI                             | `content`, `shared`                                       |
| `src/app/layout` (Phase 2) | Header, menus, footer                   | `core`, `app/shared`, `content`, `shared`                 |
| `src/content`              | Page registry, redirects, site facts    | `shared`                                                  |
| `src/shared`               | Types and pure functions for both sides | itself only, no packages                                  |
| `src/server`               | Express, forms, settings                | `content`, `shared`, server packages                      |
| `src/server.ts`            | Joins the two                           | anything in `src`                                         |

App code cannot use `window`, `document` or storage directly, because it also runs on the server.

## Pages

`src/content/page-registry.ts` is the only list of pages. Routes, prerendering, metadata, the
sitemap and the inventory all come from it. `npm run check:pages` compares it with
`docs/source/source-manifest.json`, which was read from the approved handover.

A page marked `planned` has no route and answers 404. When it is marked `foundation` or
`migrated`, a missing component is a type error.

## Requests

1. `/api/*`: never cached, JSON only. An unknown address is a JSON 404.
2. `/index.html` moves to `/`. The query is kept.
3. Files. Hashed JS and CSS are cached for a year, everything else is revalidated.
4. A live page answers with its prerendered HTML.
5. Anything else gets the approved 404 page with status 404.

## Forms

The types in `src/shared/types` are drafts of the three form requests. The routes accept JSON up to
32 KB and hand it to a `FormDelivery`. Until SMTP is connected in Phase 5, that answers 503, so a
visitor is never told that a lost message was sent. `FORMS_MODE=mock` accepts forms without sending
them and is refused in production. Field validation, rate limits and email are Phase 5.
