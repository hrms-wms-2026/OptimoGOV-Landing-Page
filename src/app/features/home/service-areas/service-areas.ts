import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { SERVICE_AREAS, ServiceArea } from '../../../../content/solutions/service-areas';
import { MediaQueries } from '../../../core/services/media-queries';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { Detail, DetailPanel } from '../../../shared/ui/detail-panel/detail-panel';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-service-areas',
  imports: [DetailPanel, Icon, RevealOnScroll, RouterLink],
  templateUrl: './service-areas.html',
  styleUrl: './service-areas.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ServiceAreas {
  protected readonly areas = SERVICE_AREAS;
  protected readonly detail = computed<Detail>(() => {
    const { id, name, tagline, intro, image, path, solutions } = this.selected();
    return {
      image,
      title: name,
      subtitle: tagline,
      intro,
      items: solutions.map((item) => ({
        title: item.name,
        text: item.description,
        href: item.path,
      })),
      note: 'Choose one solution or several, and add more from any service area when you are ready.',
      actions: [
        { label: `Explore more ${name}`, href: path },
        { label: 'Book a demo', href: `/contact.html?solution=${id}` },
      ],
    };
  });

  private readonly selected = signal<ServiceArea>(SERVICE_AREAS[0]);

  private readonly document = inject(DOCUMENT);
  private readonly media = inject(MediaQueries);
  private readonly section = viewChild.required<ElementRef<HTMLElement>>('section');
  private readonly panel = viewChild.required(DetailPanel);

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
    this.panel().open();
  }
}
