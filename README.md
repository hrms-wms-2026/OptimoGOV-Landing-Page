# OptimoGov website

The public OptimoGov website: Angular pages prerendered to HTML, and an Express server that
delivers them and handles the forms, as one app on one address.

**Status: Phase 7, ready for a test environment.** The contact forms and the Health Check report
are emailed as soon as the SMTP settings are filled in. Until then the server answers 503, and the page
says that nothing was sent. See the [page inventory](docs/page-inventory.md).

## Set up

You need Node 24.15 or newer in the 24 line (`.nvmrc` pins the version used here) and npm 11.
`npm ci` stops with an error on any other version.

```bash
npm ci
npm start                 # development, http://localhost:4200
npm run build             # checks the pages, writes the sitemap, builds and checks the result
npm run serve             # the production build, http://localhost:3000
```

No settings are needed for local work. `.env.example` lists the ones the server reads. To send real
emails, copy it to `.env`, fill in the SMTP lines and run `npm run serve`, see
[operations](docs/operations.md#connect-email).

## Checks

| Command                    | What it does                                                                                                                          |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run format:check`     | Formatting                                                                                                                            |
| `npm run lint`             | ESLint, including the layer boundaries                                                                                                |
| `npm run typecheck`        | Types, including templates, scripts and tests                                                                                         |
| `npm test`                 | Angular unit tests                                                                                                                    |
| `npm run test:integration` | Express server, email, settings and lint boundary tests                                                                               |
| `npm run test:e2e`         | Playwright against the production build and a test mail server, so build first. The first time, run `npx playwright install chromium` |

CI runs all of them on every push. `npm run smoke -- https://…` checks a site that is online.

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
- [Release and handover](docs/release.md)
- [Quality report](docs/quality-report.md), with what still blocks going live
- [Operations](docs/operations.md)
- [Risk log](docs/risk-log.md)
