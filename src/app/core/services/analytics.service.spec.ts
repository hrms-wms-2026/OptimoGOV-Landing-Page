import { DOCUMENT, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { ANALYTICS_ID, AnalyticsService } from './analytics.service';
import { ConsentService } from './consent.service';

describe('AnalyticsService', () => {
  const scripts = () =>
    TestBed.inject(DOCUMENT).head.querySelectorAll('script[src*="googletagmanager"]');

  function start(id: string): ConsentService {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), { provide: ANALYTICS_ID, useValue: id }],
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
    const consent = start('G-TEST');
    expect(consent.needsAnswer()).toBe(true);
    expect(scripts()).toHaveLength(0);

    consent.answer('yes');
    TestBed.tick();
    consent.answer('yes');
    TestBed.tick();
    expect(scripts()).toHaveLength(1);
    expect(localStorage.getItem('og-consent')).toBe('yes');
  });

  it('loads nothing after a no, and does not ask again', () => {
    const consent = start('G-TEST');
    consent.answer('no');
    TestBed.tick();
    expect(scripts()).toHaveLength(0);
    expect(consent.needsAnswer()).toBe(false);
  });

  it('respects a saved yes', () => {
    localStorage.setItem('og-consent', 'yes');
    expect(start('G-TEST').needsAnswer()).toBe(false);
    expect(scripts()).toHaveLength(1);
  });

  it('loads nothing without a measurement id', () => {
    start('').answer('yes');
    TestBed.tick();
    expect(scripts()).toHaveLength(0);
  });
});
