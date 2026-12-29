import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { SERVICE_AREAS, ServiceArea } from '../../../../content/solutions/service-areas';
import { MediaQueries } from '../../../core/services/media-queries';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { Drawer } from '../../../shared/ui/drawer/drawer';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-service-areas',
  imports: [Drawer, Icon, RevealOnScroll, RouterLink],
  templateUrl: './service-areas.html',
  styleUrl: './service-areas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceAreas {
  protected readonly areas = SERVICE_AREAS;
  protected readonly selected = signal<ServiceArea>(SERVICE_AREAS[0]);

  private readonly document = inject(DOCUMENT);
  private readonly media = inject(MediaQueries);
  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly drawer = viewChild.required(Drawer);

  constructor() {
    const route = inject(ActivatedRoute);
    const destroyRef = inject(DestroyRef);
    // An address such as /#events opens that service area.
    afterNextRender(() => {
      route.fragment.pipe(takeUntilDestroyed(destroyRef)).subscribe((fragment) => {
        const area = SERVICE_AREAS.find((item) => item.id === fragment);
        if (area) {
          this.document.getElementById(area.id)?.scrollIntoView({ block: 'center' });
          this.show(area);
        }
      });
    });
  }

  /** Brings the visitor, and the keyboard, to this section. */
  focus(): void {
    const section = this.section().nativeElement;
    section.scrollIntoView({ behavior: this.media.reducedMotion() ? 'auto' : 'smooth' });
    section.focus({ preventScroll: true });
  }

  protected show(area: ServiceArea): void {
    this.selected.set(area);
    this.drawer().open();
  }
}
