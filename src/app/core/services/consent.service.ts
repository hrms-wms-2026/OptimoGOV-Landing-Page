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

  readonly needsAnswer = computed(() => this.choice() === 'unanswered');
  readonly analyticsAllowed = computed(() => this.choice() === 'yes');

  constructor() {
    afterNextRender(() => {
      const saved = this.storage.get(STORAGE_KEY);
      this.choice.set(saved === 'yes' || saved === 'no' ? saved : 'unanswered');
    });
  }

  answer(choice: ConsentChoice): void {
    this.choice.set(choice);
    this.storage.set(STORAGE_KEY, choice);
  }
}
