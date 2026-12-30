import { Injectable, afterNextRender, computed, inject, signal } from '@angular/core';

import { BrowserStorage } from './browser-storage';

export type ConsentChoice = 'yes' | 'no';

const STORAGE_KEY = 'og-consent';

/** Remembers whether the visitor allows analytics. Nothing is allowed until they say yes. */
@Injectable({ providedIn: 'root' })
export class ConsentService {
  private readonly storage = inject(BrowserStorage);
  /** "unknown" until the browser has been asked, so the server never draws the banner. */
  private readonly choice = signal<ConsentChoice | 'unknown' | 'unanswered'>('unknown');

  /** How often the visitor asked to see the question again since their last answer. */
  private readonly reopenings = signal(0);

  readonly reopened = this.reopenings.asReadonly();
  readonly needsAnswer = computed(() => this.choice() === 'unanswered' || this.reopened() > 0);
  readonly analyticsAllowed = computed(() => this.choice() === 'yes');
  readonly analyticsRefused = computed(() => this.choice() === 'no');

  constructor() {
    afterNextRender(() => {
      const saved = this.storage.get(STORAGE_KEY);
      this.choice.set(saved === 'yes' || saved === 'no' ? saved : 'unanswered');
    });
  }

  /** Asks again. The last answer counts until there is a new one. */
  reopen(): void {
    this.reopenings.update((count) => count + 1);
  }

  answer(choice: ConsentChoice): void {
    // Saved first, because taking back a yes loads the page again.
    this.storage.set(STORAGE_KEY, choice);
    this.choice.set(choice);
    this.reopenings.set(0);
  }
}
