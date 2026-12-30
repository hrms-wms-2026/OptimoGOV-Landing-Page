import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import type { PageEntry } from '../../../content/page-registry';
import { SITE } from '../../../content/site';

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly document = inject(DOCUMENT);
  private readonly meta = inject(Meta);
  private readonly title = inject(Title);

  apply(page: PageEntry, structuredData: readonly object[]): void {
    this.title.setTitle(page.title);
    this.meta.updateTag({ name: 'description', content: page.description });
    this.meta.updateTag({ property: 'og:image', content: SITE.shareImage.url });
    this.meta.updateTag({ property: 'og:image:width', content: `${SITE.shareImage.width}` });
    this.meta.updateTag({ property: 'og:image:height', content: `${SITE.shareImage.height}` });
    this.meta.updateTag({ name: 'twitter:image', content: SITE.shareImage.url });

    if (page.indexable) {
      this.applyIndexable(page);
    } else {
      this.applyHidden();
    }
    this.applyStructuredData(structuredData);
  }

  private applyIndexable(page: PageEntry): void {
    const url = SITE.origin + page.path;
    this.meta.removeTag('name="robots"');
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE.name });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: page.description });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    let link = this.canonicalLink();
    if (!link) {
      link = this.document.createElement('link');
      link.rel = 'canonical';
      this.document.head.appendChild(link);
    }
    link.href = url;
  }

  private applyHidden(): void {
    this.meta.updateTag({ name: 'robots', content: 'noindex' });
    for (const property of ['og:type', 'og:site_name', 'og:title', 'og:description', 'og:url']) {
      this.meta.removeTag(`property="${property}"`);
    }
    this.meta.removeTag('name="twitter:card"');
    this.canonicalLink()?.remove();
  }

  private applyStructuredData(items: readonly object[]): void {
    const type = 'application/ld+json';
    this.document.head
      .querySelectorAll(`script[type="${type}"]`)
      .forEach((script) => script.remove());
    for (const data of items) {
      const script = this.document.createElement('script');
      script.type = type;
      // "<" is escaped so that no value can close the script element.
      script.textContent = JSON.stringify(data).replaceAll('<', '\\u003c');
      this.document.head.appendChild(script);
    }
  }

  private canonicalLink(): HTMLLinkElement | null {
    return this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  }
}
