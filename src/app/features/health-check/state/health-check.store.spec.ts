import { TestBed } from '@angular/core/testing';

import { HealthCheckStore } from './health-check.store';

describe('HealthCheckStore', () => {
  let store: InstanceType<typeof HealthCheckStore>;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [HealthCheckStore] });
    store = TestBed.inject(HealthCheckStore);
    store.start('Example Council');
  });

  const answerAll = () => {
    while (store.question()) {
      store.choose(0);
      store.next();
    }
  };

  it('waits for a service', () => {
    store.confirmServices();
    expect(store.step()).toBe('services');
  });

  it('goes from the services to a result', () => {
    store.toggle('courses');
    store.confirmServices();
    expect(store.progress()).toEqual({ position: 2, total: 5, percent: 20 });
    answerAll();
    expect(store.result()?.score).toBe(100);
  });

  it('forgets answers that no longer apply when the services change', () => {
    store.toggle('halls');
    store.confirmServices();
    answerAll();
    expect(Object.keys(store.answers())).toContain('halls');

    store.restart();
    expect(store.answers()).toEqual({});
    store.confirmServices();
    store.choose(2);
    store.back();
    store.toggle('halls');
    store.toggle('waste');
    expect(store.answers()).toEqual({});
    store.confirmServices();
    answerAll();
    expect(Object.keys(store.answers())).toEqual(['pay', 'approve', 'waste', 'finance']);
  });

  it('shows the earlier answer again after going back', () => {
    store.toggle('courses');
    store.confirmServices();
    store.choose(1);
    store.next();
    store.back();
    expect(store.answer()).toBe(1);
  });
});
