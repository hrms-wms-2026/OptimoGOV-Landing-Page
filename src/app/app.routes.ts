import { Type } from '@angular/core';
import { Routes } from '@angular/router';

import { ROUTED_PAGES, RoutedPageId } from '../content/page-registry';

/** Every page the registry marks as routed must have a component here, or the build fails. */
const pageComponents: Record<RoutedPageId, () => Promise<Type<unknown>>> = {
  home: () => import('./features/home/home-page/home-page').then((m) => m.HomePage),
  accessibility: () =>
    import('./features/legal/accessibility-page/accessibility-page').then(
      (m) => m.AccessibilityPage,
    ),
  'not-found': () =>
    import('./features/not-found/not-found-page/not-found-page').then((m) => m.NotFoundPage),
};

export const routes: Routes = [
  ...ROUTED_PAGES.map((page) => ({
    path: page.path.slice(1),
    pathMatch: 'full' as const,
    loadComponent: pageComponents[page.id],
    data: { pageId: page.id },
  })),
  { path: '**', loadComponent: pageComponents['not-found'], data: { pageId: 'not-found' } },
];
