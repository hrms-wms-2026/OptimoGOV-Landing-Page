import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import {
  TitleStrategy,
  provideRouter,
  withComponentInputBinding,
  withInMemoryScrolling,
  withNavigationErrorHandler,
  withRouterConfig,
} from '@angular/router';

import { routes } from './app.routes';
import { apiErrorInterceptor } from './core/interceptors/api-error.interceptor';
import { loadNewVersion } from './core/services/new-version';
import { PageMetadataStrategy } from './core/services/page-metadata.strategy';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ anchorScrolling: 'enabled', scrollPositionRestoration: 'enabled' }),
      // Lets a second click on the same menu or logo link scroll there again.
      withRouterConfig({ onSameUrlNavigation: 'reload' }),
      withNavigationErrorHandler(loadNewVersion),
    ),
    provideHttpClient(withInterceptors([apiErrorInterceptor])),
    provideClientHydration(withEventReplay()),
    { provide: TitleStrategy, useExisting: PageMetadataStrategy },
  ],
};
