import { DOCUMENT, Injectable, inject } from '@angular/core';

import type { LeadSource } from '../../../shared/types/lead-source.types';
import { RegionStore } from '../state/region.store';
import { VisitStorage } from './browser-storage';

const STORAGE_KEY = 'og-src';
type FirstVisit = Omit<LeadSource, 'page' | 'siteRegion'>;

/** Remembers how a visit began, only for this visit, so that a form can say where a lead came from. */
@Injectable({ providedIn: 'root' })
export class LeadSourceService {
  private readonly document = inject(DOCUMENT);
  private readonly storage = inject(VisitStorage);
  private readonly regions = inject(RegionStore);

  /** Call once, when the site opens. */
  remember(): void {
    const { pathname, search } = this.document.location;
    const query = new URLSearchParams(search);
    const known = this.read();
    const visit = known ?? { landingPage: pathname, referrer: this.referrer() };
    if (known?.utmSource) {
      return;
    }
    const campaign = {
      utmSource: query.get('utm_source') ?? undefined,
      utmMedium: query.get('utm_medium') ?? undefined,
      utmCampaign: query.get('utm_campaign') ?? undefined,
    };
    this.storage.set(STORAGE_KEY, JSON.stringify({ ...visit, ...campaign }));
  }

  current(): LeadSource {
    return {
      ...this.read(),
      page: this.document.location.pathname,
      siteRegion: this.regions.region().id,
    };
  }

  /** Without the query, which can hold personal details of another site. */
  private referrer(): string {
    const { referrer } = this.document;
    if (!URL.canParse(referrer)) {
      return '';
    }
    const { origin, pathname } = new URL(referrer);
    return origin + pathname;
  }

  private read(): FirstVisit | null {
    try {
      return JSON.parse(this.storage.get(STORAGE_KEY) ?? 'null') as FirstVisit | null;
    } catch {
      return null;
    }
  }
}
