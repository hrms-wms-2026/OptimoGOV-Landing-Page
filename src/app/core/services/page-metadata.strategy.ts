import { Injectable, inject } from '@angular/core';
import { RouterStateSnapshot, TitleStrategy } from '@angular/router';

import { PAGES } from '../../../content/page-registry';
import { structuredData } from '../../../content/structured-data';
import { SeoService } from './seo.service';

/** Sets the title and metadata of the page that was just opened, from the page registry. */
@Injectable({ providedIn: 'root' })
export class PageMetadataStrategy extends TitleStrategy {
  private readonly seo = inject(SeoService);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    let route = snapshot.root;
    while (route.firstChild) {
      route = route.firstChild;
    }
    const pageId: unknown = route.data['pageId'];
    const page = PAGES.find((entry) => entry.id === pageId);
    if (!page) {
      throw new Error(`Route "${snapshot.url}" is not linked to a page in the registry.`);
    }
    this.seo.apply(page, structuredData(route.data));
  }
}
