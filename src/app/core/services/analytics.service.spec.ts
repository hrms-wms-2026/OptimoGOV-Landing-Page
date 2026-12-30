import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { DOCUMENT, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { AnalyticsService } from './analytics.service';
import { ConsentService } from './consent.service';

// Taking back a yes loads the page again, so tests/e2e/analytics.spec.ts covers it.
describe('AnalyticsService', () => {
  const scripts = () =>
    TestBed.inject(DOCUMENT).head.querySelectorAll('script[src*="googletagmanager"]');
  const settings = () => TestBed.inject(HttpTestingController).match('/api/settings');

  function start(): ConsentService {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    TestBed.inject(AnalyticsService);
    TestBed.tick();
    return TestBed.inject(ConsentService);
  }

  beforeEach(() => localStorage.clear());
  afterEach(() => {
    scripts().forEach((script) => script.remove());
    localStorage.clear();
  });

  it('waits for an answer, then loads once after a yes', () => {
    const consent = start();
    expect(consent.needsAnswer()).toBe(true);
    expect(settings()).toHaveLength(0);

    consent.answer('yes');
    TestBed.tick();
    settings()[0].flush({ analyticsId: 'G-TEST' });
    consent.reopen();
    consent.answer('yes');
    TestBed.tick();
    expect(settings()).toHaveLength(0);
    expect(scripts()).toHaveLength(1);
    expect(localStorage.getItem('og-consent')).toBe('yes');
  });

  it('asks for nothing after a no, and shows the question again only on request', () => {
    const consent = start();
    consent.answer('no');
    TestBed.tick();
    expect(settings()).toHaveLength(0);
    expect(consent.needsAnswer()).toBe(false);

    consent.reopen();
    expect(consent.needsAnswer()).toBe(true);
    expect(consent.analyticsAllowed()).toBe(false);
  });

  it('respects a saved yes', () => {
    localStorage.setItem('og-consent', 'yes');
    expect(start().needsAnswer()).toBe(false);
    settings()[0].flush({ analyticsId: 'G-TEST' });
    expect(scripts()).toHaveLength(1);
  });

  it('loads nothing when the yes is taken back before the id arrives', () => {
    const consent = start();
    consent.answer('yes');
    TestBed.tick();
    const [request] = settings();
    consent.answer('no');
    request.flush({ analyticsId: 'G-TEST' });
    expect(scripts()).toHaveLength(0);
  });

  it('loads nothing without a measurement id', () => {
    start().answer('yes');
    TestBed.tick();
    settings()[0].flush({ analyticsId: '' });
    expect(scripts()).toHaveLength(0);
  });
});
