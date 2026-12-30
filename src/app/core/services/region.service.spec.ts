import { ChangeDetectionStrategy, Component, DOCUMENT, inject, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { RegionService } from './region.service';

@Component({
  template: `
    <p id="text">{{ text() }}</p>
    <p id="kept" data-keep-wording>for councils</p>
    <img alt="a council hall" />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
class Page {
  readonly region = inject(RegionService);
  readonly text = signal('for councils');
}

describe('RegionService', () => {
  beforeEach(() => localStorage.clear());
  afterEach(() => {
    localStorage.clear();
    document.body.replaceChildren();
  });

  async function open() {
    const fixture = TestBed.createComponent(Page);
    const document = TestBed.inject(DOCUMENT);
    document.body.appendChild(fixture.nativeElement);
    await fixture.whenStable();
    const read = () => ({
      text: document.getElementById('text')?.textContent,
      kept: document.getElementById('kept')?.textContent,
      alt: document.querySelector('img')?.alt,
      lang: document.documentElement.lang,
    });
    return { fixture, page: fixture.componentInstance, read };
  }

  it('rewrites the page, follows new text, and puts the original back', async () => {
    const { fixture, page, read } = await open();

    page.region.select('us');
    await fixture.whenStable();
    expect(read()).toEqual({
      text: 'for municipalities',
      kept: 'for councils',
      alt: 'a municipality hall',
      lang: 'en-US',
    });

    page.text.set('council services');
    await fixture.whenStable();
    expect(read().text).toBe('municipal services');

    page.region.select('au');
    await fixture.whenStable();
    expect(read()).toMatchObject({
      text: 'council services',
      alt: 'a council hall',
      lang: 'en-AU',
    });
  });

  it('restores a saved region', async () => {
    localStorage.setItem('og-region', 'ca');
    expect((await open()).read().text).toBe('for municipalities');
  });

  it('ignores a saved region it does not know', async () => {
    localStorage.setItem('og-region', 'nowhere');
    expect((await open()).read().text).toBe('for councils');
  });
});
