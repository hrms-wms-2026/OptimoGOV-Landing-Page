import { HttpClient } from '@angular/common/http';
import { DOCUMENT, Injectable, effect, inject } from '@angular/core';

import type { SettingsResponse } from '../../../shared/types/api-response.types';
import { ConsentService } from './consent.service';

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
} & Record<`ga-disable-${string}`, boolean>;

/** Loads GA4 once, and only when the server has a measurement id and the visitor has accepted. */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly document = inject(DOCUMENT);
  private readonly view = this.document.defaultView as AnalyticsWindow | null;
  private readonly http = inject(HttpClient);
  private readonly consent = inject(ConsentService);
  private asked = false;
  /** The measurement id, once GA4 is on this page. */
  private loadedId = '';

  constructor() {
    effect(() => {
      if (this.consent.analyticsAllowed()) {
        this.start();
      } else if (this.consent.analyticsRefused()) {
        this.stop();
      }
    });
  }

  /** Counts an event. Never pass anything a visitor typed. Does nothing without consent. */
  track(event: string, details: Readonly<Record<string, string | number>> = {}): void {
    if (this.loadedId && this.consent.analyticsAllowed()) {
      this.view?.gtag?.('event', event, details);
    }
  }

  private start(): void {
    if (this.asked) {
      return;
    }
    this.asked = true;
    this.http.get<SettingsResponse>('/api/settings').subscribe({
      next: ({ analyticsId }) => {
        // The visitor may have changed their mind while the answer was on its way.
        if (analyticsId && this.consent.analyticsAllowed()) {
          this.load(analyticsId);
        } else {
          this.asked = false;
        }
      },
      // The site works the same without analytics.
      error: () => (this.asked = false),
    });
  }

  private load(id: string): void {
    const view = this.view;
    if (this.loadedId || !view) {
      return;
    }
    this.loadedId = id;

    const queue = (view.dataLayer ??= []);
    view.gtag = function gtag() {
      // gtag.js only understands the arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments);
    };
    view.gtag('js', new Date());
    view.gtag('config', id);

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
    this.document.head.appendChild(script);
  }

  /** Removes what GA4 left behind. A script cannot be unloaded, so a page that has it starts again. */
  private stop(): void {
    this.removeCookies();
    if (this.loadedId && this.view) {
      this.view[`ga-disable-${this.loadedId}`] = true;
      this.view.location.reload();
    }
  }

  private removeCookies(): void {
    const names = this.document.cookie
      .split('; ')
      .map((cookie) => cookie.split('=')[0])
      .filter((name) => /^_ga(?:_|$)/.test(name));
    // GA4 puts them on the widest domain it can, such as .optimogov.com for www.optimogov.com.
    const labels = this.document.location.hostname.split('.');
    const domains = labels.map((_, index) => `; domain=${labels.slice(index).join('.')}`);
    for (const name of names) {
      for (const domain of ['', ...domains]) {
        this.document.cookie = `${name}=; path=/; max-age=0${domain}`;
      }
    }
  }
}
