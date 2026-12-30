import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

import { MediaQueries } from '../../core/services/media-queries';

/**
 * Fades a block in the first time it is scrolled into view. The block is only hidden once the
 * browser is ready to show it again, so it stays readable without scripts.
 */
@Directive({ selector: '[appRevealOnScroll]' })
export class RevealOnScroll {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const media = inject(MediaQueries);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (media.reducedMotion() || !('IntersectionObserver' in globalThis)) {
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            element.classList.add('is-revealed');
            observer.disconnect();
          } else {
            element.classList.add('is-waiting');
          }
        },
        { threshold: 0.12 },
      );
      observer.observe(element);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
