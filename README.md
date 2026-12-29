# OptimoGov website

The public OptimoGov website: Angular pages prerendered to HTML, and an Express server that
delivers them and handles the forms, as one app on one address.

**Status: Phase 2, landing page and shared site parts.** The home, accessibility and 404 pages are
finished. The other 56 public pages answer 404 until Phases 3 and 4, so links to them lead to the
404 page for now. `npm run check:pages -- --release` fails until every page is built. See the
[page inventory](docs/page-inventory.md).

## Set up

You need Node 24.15 or newer in the 24 line (`.nvmrc` pins the version used here) and npm 11.
`npm ci` stops with an error on any other version.

```bash
npm ci
npm start                 # development, http://localhost:4200
npm run build             # checks the pages, writes the sitemap, builds and checks the result
npm run serve             # the production build, http://localhost:3000
```

No settings are needed for local work. `.env.example` lists the ones the server reads.

## Checks

| Command                    | What it does                                                                                                   |
| -------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `npm run format:check`     | Formatting                                                                                                     |
| `npm run lint`             | ESLint, including the layer boundaries                                                                         |
| `npm run typecheck`        | Types, including templates, scripts and tests                                                                  |
| `npm test`                 | Angular unit tests                                                                                             |
| `npm run test:integration` | Express server, settings and lint boundary tests                                                               |
| `npm run test:e2e`         | Playwright against the production build, so build first. The first time, run `npx playwright install chromium` |

CI runs all of them on every push.

## Stack

Angular 22 (standalone, SSR, hydration), Express 5, TypeScript 6, SCSS, Vitest, Playwright.
Exact versions are pinned in `package.json` and `package-lock.json`.

## Working on it

- Branch from `main`, keep one plan task or one page group to a pull request, and name the task in
  the title, such as "P2.03 Site header and menus".
- CI must pass before a merge.
- Never commit credentials. SMTP details live only in the host's secret store.
- To add a page: build its component, change its status in `src/content/page-registry.ts`, and add
  the component in `src/app/app.routes.ts`. The build fails if one is missing. Then run
  `npm run docs:inventory`.

## Documents

- [Architecture](docs/architecture.md)
- [Page inventory](docs/page-inventory.md)
- [Comparison checklist](docs/comparison-checklist.md)
- [Deployment requirements](docs/deployment.md)
- [Operations](docs/operations.md)
- [Risk log](docs/risk-log.md)
