import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { SOLUTIONS_PAGE_AREAS } from '../../../../content/solutions/solutions-page';
import { MediaQueries } from '../../../core/services/media-queries';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { UrlPipe } from '../../../shared/pipes/url.pipe';
import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-solutions-page',
  imports: [CtaPanel, Icon, RevealOnScroll, RouterLink, UrlPipe],
  templateUrl: './solutions-page.html',
  styleUrl: './solutions-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SolutionsPage {
  protected readonly areas = SOLUTIONS_PAGE_AREAS;
  /** The service area in the middle of the screen. */
  protected readonly current = signal<string | null>(null);

  private readonly jumpLinks = viewChild.required<ElementRef<HTMLElement>>('jumpLinks');
  private readonly rows = viewChildren<ElementRef<HTMLElement>>('row');

  constructor() {
    const media = inject(MediaQueries);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (!('IntersectionObserver' in globalThis)) {
        return;
      }
      const observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((item) => item.isIntersecting);
          if (entry) {
            this.current.set(entry.target.id);
            this.bringIntoView(entry.target.id, media.reducedMotion());
          }
        },
        { rootMargin: '-45% 0px -50% 0px' },
      );
      this.rows().forEach((row) => observer.observe(row.nativeElement));
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }

  /** On a narrow screen the jump links scroll sideways. */
  private bringIntoView(id: string, reducedMotion: boolean): void {
    const bar = this.jumpLinks().nativeElement;
    const link = bar.querySelector<HTMLElement>(`[data-area="${id}"]`);
    if (link) {
      bar.scrollTo({
        left: link.offsetLeft - bar.clientWidth / 2 + link.clientWidth / 2,
        behavior: reducedMotion ? 'auto' : 'smooth',
      });
    }
  }
}
