import { DOCUMENT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { TitleStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { PAGES, ROUTED_PAGES } from '../content/page-registry';
import { routes } from './app.routes';
import { PageMetadataStrategy } from './core/services/page-metadata.strategy';

describe('routes', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(routes, withComponentInputBinding()),
        { provide: TitleStrategy, useExisting: PageMetadataStrategy },
      ],
    });
  });

  const head = () => TestBed.inject(DOCUMENT).head;
  const attribute = (selector: string, name: string) =>
    head().querySelector(selector)?.getAttribute(name) ?? null;

  it('has one route for each live page and none for a planned page', () => {
    const paths = routes.map((route) => `/${route.path}`);
    expect(paths).toEqual([...ROUTED_PAGES.map((page) => page.path), '/**']);
  });

  for (const page of ROUTED_PAGES) {
    it(`opens ${page.path} with its approved metadata`, async () => {
      const harness = await RouterTestingHarness.create(page.path);
      expect(harness.routeNativeElement?.querySelectorAll('h1')).toHaveLength(1);
      expect(TestBed.inject(DOCUMENT).title).toBe(page.title);
      expect(attribute('meta[name="description"]', 'content')).toBe(page.description);
      expect(attribute('link[rel="canonical"]', 'href')).toBe(
        page.indexable ? `https://optimogov.com${page.path}` : null,
      );
      expect(attribute('meta[name="robots"]', 'content')).toBe(page.indexable ? null : 'noindex');
    });
  }

  it('clears the metadata of the page before when an address is unknown', async () => {
    const harness = await RouterTestingHarness.create('/accessibility.html');
    const planned = PAGES.find((page) => page.id === 'contact');
    await harness.navigateByUrl(planned?.path ?? '');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('This page');
    expect(attribute('meta[name="robots"]', 'content')).toBe('noindex');
    expect(attribute('link[rel="canonical"]', 'href')).toBeNull();
    expect(attribute('meta[property="og:url"]', 'content')).toBeNull();
  });
});
