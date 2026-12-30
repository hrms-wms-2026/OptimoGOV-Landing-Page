import { DOCUMENT, inject } from '@angular/core';
import { type NavigationError, Router } from '@angular/router';

/**
 * A page that was open during a release can ask for a script that is gone. Loading the address in full
 * brings the new version. Never on the first page, where it could repeat for ever.
 */
export function loadNewVersion({ url }: NavigationError): void {
  const view = inject(DOCUMENT).defaultView;
  if (inject(Router).navigated) {
    view?.location.assign(url);
  }
}
