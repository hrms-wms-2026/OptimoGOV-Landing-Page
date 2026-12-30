import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import {
  HEALTH_CHECK_CATEGORIES,
  HEALTH_CHECK_SERVICES,
} from '../../../../../shared/data/health-check-questions';
import type { AnswerIndex } from '../../../../../shared/types/health-check.types';
import { MediaQueries } from '../../../../core/services/media-queries';
import { HealthCheckStore } from '../../state/health-check.store';
import { Results } from '../results/results';

/** How long a chosen answer stays on screen before the next question. */
const PAUSE = 220;
const KEYS = ['A', 'B', 'C', 'D'];

/** Services, questions and results, one after the other in the same frame. */
@Component({
  selector: 'app-assessment',
  imports: [Results],
  templateUrl: './assessment.html',
  styleUrl: './assessment.scss',
  host: { '(document:keydown)': 'pressKey($event)' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Assessment {
  protected readonly store = inject(HealthCheckStore);
  private readonly media = inject(MediaQueries);
  private readonly frame = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly heading = viewChild<ElementRef<HTMLElement>>('heading');

  protected readonly categories = HEALTH_CHECK_CATEGORIES;
  protected readonly services = HEALTH_CHECK_SERVICES;
  protected readonly keys = KEYS;
  /** True while a chosen answer is being shown, so a second click can't skip a question. */
  private readonly moving = signal(false);

  constructor() {
    afterRenderEffect(() => {
      this.store.step();
      this.showTop();
    });
  }

  protected choose(answer: number): void {
    if (this.moving()) {
      return;
    }
    this.store.choose(answer as AnswerIndex);
    this.moving.set(true);
    setTimeout(() => {
      this.moving.set(false);
      this.store.next();
    }, PAUSE);
  }

  /** A to D, or 1 to 4. */
  protected pressKey(event: KeyboardEvent): void {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test((event.target as HTMLElement).tagName);
    if (!this.store.question() || typing || event.ctrlKey || event.metaKey || event.altKey) {
      return;
    }
    const letter = KEYS.indexOf(event.key.toUpperCase());
    const answer = letter >= 0 ? letter : ['1', '2', '3', '4'].indexOf(event.key);
    if (answer >= 0) {
      event.preventDefault();
      this.choose(answer);
    }
  }

  /** Moves to the new question, and scrolls only when its top is out of sight. */
  private showTop(): void {
    this.heading()?.nativeElement.focus({ preventScroll: true });
    const element = this.frame.nativeElement;
    const { top } = element.getBoundingClientRect();
    if (top < 70 || top > (element.ownerDocument.defaultView?.innerHeight ?? 0) / 2) {
      element.scrollIntoView({
        behavior: this.media.reducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }
}
