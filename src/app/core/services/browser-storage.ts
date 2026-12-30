import { DOCUMENT, Injectable, inject } from '@angular/core';

/** localStorage that does nothing on the server or where the visitor's browser blocks it. */
@Injectable({ providedIn: 'root' })
export class BrowserStorage {
  protected readonly window = inject(DOCUMENT).defaultView;

  get(key: string): string | null {
    try {
      return this.area()?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  set(key: string, value: string): void {
    try {
      this.area()?.setItem(key, value);
    } catch {
      // The choice still holds for this visit.
    }
  }

  protected area(): Storage | undefined {
    return this.window?.localStorage;
  }
}

/** The same for values that end with the visit. */
@Injectable({ providedIn: 'root' })
export class VisitStorage extends BrowserStorage {
  protected override area(): Storage | undefined {
    return this.window?.sessionStorage;
  }
}
