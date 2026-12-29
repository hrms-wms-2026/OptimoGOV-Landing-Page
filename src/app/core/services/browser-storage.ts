import { DOCUMENT, Injectable, inject } from '@angular/core';

/** localStorage that does nothing on the server or where the visitor's browser blocks it. */
@Injectable({ providedIn: 'root' })
export class BrowserStorage {
  private readonly window = inject(DOCUMENT).defaultView;

  get(key: string): string | null {
    try {
      return this.window?.localStorage.getItem(key) ?? null;
    } catch {
      return null;
    }
  }

  set(key: string, value: string): void {
    try {
      this.window?.localStorage.setItem(key, value);
    } catch {
      // The choice still holds for this visit.
    }
  }
}
