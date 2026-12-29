import { RenderMode, ServerRoute } from '@angular/ssr';

import { ROUTED_PAGES } from '../content/page-registry';

/** Known pages become static HTML at build time. Anything else is a real 404. */
export const serverRoutes: ServerRoute[] = [
  ...ROUTED_PAGES.map((page): ServerRoute => ({
    path: page.path.slice(1),
    renderMode: RenderMode.Prerender,
  })),
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
