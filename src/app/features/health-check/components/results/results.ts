import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import type { HealthCheckResult } from '../../../../../shared/utils/health-check-scoring';
import { MediaQueries } from '../../../../core/services/media-queries';
import { HealthCheckStore } from '../../state/health-check.store';
import { ReportForm } from '../report-form/report-form';

const COUNT_UP = 900;
const RING = 2 * Math.PI * 52;

@Component({
  selector: 'app-results',
  imports: [ReportForm, RouterLink],
  templateUrl: './results.html',
  styleUrl: './results.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Results {
  readonly result = input.required<HealthCheckResult>();

  protected readonly store = inject(HealthCheckStore);
  private readonly heading = viewChild.required<ElementRef<HTMLElement>>('heading');
  /** Share of the score on screen, from 0 to 1, while it counts up. */
  private readonly shown = signal(0);

  protected readonly today = new Date().toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
  protected readonly ring = RING;
  protected readonly score = computed(() => Math.round(this.result().score * this.shown()));
  protected readonly gap = computed(
    () => RING * (1 - (this.shown() ? this.result().score / 100 : 0)),
  );
  protected readonly quickWins = computed(() =>
    this.result().quickWins.length
      ? this.result().quickWins
      : [
          {
            title: 'Keep it up',
            text: 'Every area scored top marks. A demo can show what else your team could hand over to the system.',
          },
        ],
  );
  protected readonly strengths = computed(() =>
    this.result().strengths.length
      ? this.result().strengths
      : ['You have taken the first step by checking where you stand.'],
  );
  protected readonly peers = computed(() =>
    this.result().peers.length
      ? this.result().peers
      : [
          {
            value: '60+',
            text: 'local governments already run their bookings on OptimoGov.',
            source: 'OptimoGov, 2026',
          },
        ],
  );

  constructor() {
    const view = inject(DOCUMENT).defaultView;
    const media = inject(MediaQueries);
    let frame = 0;
    inject(DestroyRef).onDestroy(() => view?.cancelAnimationFrame(frame));
    afterNextRender(() => {
      this.heading().nativeElement.focus({ preventScroll: true });
      if (!view || media.reducedMotion()) {
        this.shown.set(1);
        return;
      }
      const start = view.performance.now();
      const tick = (now: number) => {
        this.shown.set(Math.min(1, Math.max(0.001, (now - start) / COUNT_UP)));
        if (this.shown() < 1) {
          frame = view.requestAnimationFrame(tick);
        }
      };
      frame = view.requestAnimationFrame(tick);
    });
  }
}
