import { Injectable, computed, inject, signal } from '@angular/core';

import type {
  AnswerIndex,
  HealthCheckServiceId,
} from '../../../../shared/types/health-check.types';
import {
  type HealthCheckAnswers,
  questionsFor,
  scoreHealthCheck,
} from '../../../../shared/utils/health-check-scoring';
import { AnalyticsService } from '../../../core/services/analytics.service';

/** Where the visitor is. A number is the position of the question on screen. */
type Step = 'closed' | 'services' | 'results' | number;

/** The least a council is asked, shown before any service is picked. */
const FEWEST_QUESTIONS = 7;

/** One visitor's Health Check. It lives as long as the page and is never stored. */
@Injectable()
export class HealthCheckStore {
  private readonly analytics = inject(AnalyticsService);
  private readonly currentStep = signal<Step>('closed');
  private readonly currentCouncil = signal('');
  private readonly chosen = signal<readonly HealthCheckServiceId[]>([]);
  private readonly given = signal<HealthCheckAnswers>({});
  private readonly questions = computed(() => questionsFor(this.chosen()));

  readonly step = this.currentStep.asReadonly();
  readonly council = this.currentCouncil.asReadonly();
  readonly services = this.chosen.asReadonly();
  readonly question = computed(() => {
    const step = this.currentStep();
    return typeof step === 'number' ? this.questions()[step] : null;
  });
  /** The answer given earlier to the question on screen. */
  readonly answer = computed(() => this.given()[this.question()?.id ?? '']);
  /** Only the answers that belong to the chosen services. */
  readonly answers = computed<HealthCheckAnswers>(() =>
    Object.fromEntries(
      this.questions()
        .filter(({ id }) => id in this.given())
        .map(({ id }) => [id, this.given()[id]]),
    ),
  );
  readonly result = computed(() =>
    this.currentStep() === 'results' ? scoreHealthCheck(this.chosen(), this.given()) : null,
  );
  /** Picking the services counts as the first question. */
  readonly progress = computed(() => {
    const step = this.currentStep();
    const done = typeof step === 'number' ? step + 1 : 0;
    const asked =
      typeof step === 'number'
        ? this.questions().length
        : Math.max(this.questions().length, FEWEST_QUESTIONS);
    return {
      position: done + 1,
      total: asked + 1,
      percent: Math.round((done / (asked + 1)) * 100),
    };
  });

  start(council: string): void {
    this.currentCouncil.set(council);
    this.restart();
    this.analytics.track('health_check_start');
  }

  /** Clears the answers and keeps the services. */
  restart(): void {
    this.given.set({});
    this.currentStep.set('services');
  }

  toggle(service: HealthCheckServiceId): void {
    this.chosen.update((chosen) =>
      chosen.includes(service) ? chosen.filter((id) => id !== service) : [...chosen, service],
    );
  }

  confirmServices(): void {
    if (this.chosen().length) {
      this.currentStep.set(0);
      this.analytics.track('health_check_services', { services: this.chosen().join(',') });
    }
  }

  choose(answer: AnswerIndex): void {
    const question = this.question();
    if (question) {
      this.given.update((given) => ({ ...given, [question.id]: answer }));
    }
  }

  next(): void {
    const step = this.currentStep();
    if (typeof step !== 'number') {
      return;
    }
    if (step < this.questions().length - 1) {
      this.currentStep.set(step + 1);
      return;
    }
    this.currentStep.set('results');
    const result = this.result();
    if (result) {
      this.analytics.track('health_check_complete', {
        score: result.score,
        band: result.band.name,
      });
    }
  }

  back(): void {
    const step = this.currentStep();
    this.currentStep.set(typeof step === 'number' && step > 0 ? step - 1 : 'services');
  }
}
