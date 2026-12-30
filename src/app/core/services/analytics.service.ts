import { DOCUMENT, Injectable, InjectionToken, effect, inject } from '@angular/core';

import { SITE } from '../../../content/site';
import { ConsentService } from './consent.service';

export const ANALYTICS_ID = new InjectionToken<string>('GA4 measurement id', {
  providedIn: 'root',
  factory: () => SITE.analyticsId,
});

interface AnalyticsWindow {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
}

/** Loads GA4 once, and only when a measurement id is set and the visitor has accepted. */
@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private readonly document = inject(DOCUMENT);
  private readonly id = inject(ANALYTICS_ID);
  private readonly consent = inject(ConsentService);
  private loaded = false;

  constructor() {
    effect(() => {
      if (this.id && this.consent.analyticsAllowed()) {
        this.load();
      }
    });
  }

  /** Counts an event. Never pass anything a visitor typed. Does nothing without consent. */
  track(event: string, details: Readonly<Record<string, string | number>> = {}): void {
    if (this.loaded && this.consent.analyticsAllowed()) {
      (this.document.defaultView as (Window & AnalyticsWindow) | null)?.gtag?.(
        'event',
        event,
        details,
      );
    }
  }

  private load(): void {
    const view = this.document.defaultView as (Window & AnalyticsWindow) | null;
    if (this.loaded || !view) {
      return;
    }
    this.loaded = true;

    const queue = (view.dataLayer ??= []);
    view.gtag = function gtag() {
      // gtag.js only understands the arguments object, not an array.
      // eslint-disable-next-line prefer-rest-params
      queue.push(arguments);
    };
    view.gtag('js', new Date());
    view.gtag('config', this.id);

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.id)}`;
    this.document.head.appendChild(script);
  }
}
