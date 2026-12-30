import { Type } from '@angular/core';
import { Route, Routes } from '@angular/router';

import { PAGE_CONTENT, ContentPageId } from '../content/page-content';
import type { Question } from '../content/page-content.types';
import { ROUTED_PAGES, RoutedPageId } from '../content/page-registry';

type Questions = () => Promise<{ questions: readonly Question[] }>;

/**
 * The pages with a layout of their own. Every other page the registry marks as routed must have
 * its text in PAGE_CONTENT, or the build fails.
 */
const pages: Record<
  Exclude<RoutedPageId, ContentPageId>,
  { component: () => Promise<Type<unknown>>; questions?: Questions }
> = {
  home: { component: () => import('./features/home/home-page/home-page').then((m) => m.HomePage) },
  platform: {
    component: () =>
      import('./features/platform/platform-page/platform-page').then((m) => m.PlatformPage),
    questions: () => import('../content/pages/platform'),
  },
  solutions: {
    component: () =>
      import('./features/solutions/solutions-page/solutions-page').then((m) => m.SolutionsPage),
  },
  why: {
    component: () => import('./features/why-optimogov/why-page/why-page').then((m) => m.WhyPage),
    questions: () => import('../content/pages/why'),
  },
  resources: {
    component: () =>
      import('./features/resources/resources-page/resources-page').then((m) => m.ResourcesPage),
  },
  company: {
    component: () =>
      import('./features/company/company-page/company-page').then((m) => m.CompanyPage),
  },
  privacy: {
    component: () =>
      import('./features/legal/privacy-page/privacy-page').then((m) => m.PrivacyPage),
  },
  accessibility: {
    component: () =>
      import('./features/legal/accessibility-page/accessibility-page').then(
        (m) => m.AccessibilityPage,
      ),
  },
  contact: {
    component: () =>
      import('./features/contact/pages/contact-page/contact-page').then((m) => m.ContactPage),
  },
  'health-check': {
    component: () =>
      import('./features/health-check/pages/health-check-page/health-check-page').then(
        (m) => m.HealthCheckPage,
      ),
    questions: () => import('../content/pages/health-check'),
  },
  'not-found': {
    component: () =>
      import('./features/not-found/not-found-page/not-found-page').then((m) => m.NotFoundPage),
  },
};

function hasContent(id: RoutedPageId): id is ContentPageId {
  return id in PAGE_CONTENT;
}

/** What loads the page, and the text that the page and its search metadata share. */
function loaders(id: RoutedPageId): Pick<Route, 'loadComponent' | 'resolve'> {
  if (hasContent(id)) {
    return {
      loadComponent: () => import('./shared/content-page/content-page').then((m) => m.ContentPage),
      resolve: { content: () => PAGE_CONTENT[id]().then((m) => m.content) },
    };
  }
  const { component, questions } = pages[id];
  return {
    loadComponent: component,
    ...(questions && { resolve: { questions: () => questions().then((m) => m.questions) } }),
  };
}

export const routes: Routes = [
  ...ROUTED_PAGES.map(({ id, path }) => ({
    path: path.slice(1),
    pathMatch: 'full' as const,
    data: { pageId: id },
    ...loaders(id),
  })),
  { path: '**', ...loaders('not-found'), data: { pageId: 'not-found' } },
];
