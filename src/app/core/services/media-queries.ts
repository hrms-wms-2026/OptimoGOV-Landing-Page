import { DOCUMENT, Injectable, inject } from '@angular/core';

/** Safe on the server, where every question is answered with false. */
@Injectable({ providedIn: 'root' })
export class MediaQueries {
  private readonly window = inject(DOCUMENT).defaultView;

  reducedMotion(): boolean {
    return this.matches('(prefers-reduced-motion: reduce)');
  }

  canHover(): boolean {
    return this.matches('(hover: hover)');
  }

  private matches(query: string): boolean {
    return this.window?.matchMedia?.(query).matches ?? false;
  }
}
