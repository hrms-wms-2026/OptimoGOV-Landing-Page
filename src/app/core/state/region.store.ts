import { Injectable, signal } from '@angular/core';

import { DEFAULT_REGION, REGIONS, Region, RegionId } from '../../../content/regions/regions';

/** Holds the chosen region. It starts as the region the pages are prerendered in. */
@Injectable({ providedIn: 'root' })
export class RegionStore {
  private readonly current = signal<Region>(DEFAULT_REGION);
  readonly region = this.current.asReadonly();

  /** @returns false when the id is not a region we have */
  set(id: string): id is RegionId {
    const region = REGIONS.find((item) => item.id === id);
    if (region) {
      this.current.set(region);
    }
    return region !== undefined;
  }
}
