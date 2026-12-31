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
import { RouterLink } from '@angular/router';

import type { ServiceAreaId } from '../../../../content/solutions/service-areas';
import { MediaQueries } from '../../../core/services/media-queries';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { Icon } from '../../../shared/ui/icon/icon';

const FIRST_MERGE = 800;
const SHOW_MERGED = 4800;
const SHOW_APART = 2000;

/** Each service with its place in the row, and how far it drifts while the systems are apart. */
const SERVICES: readonly { icon: ServiceAreaId; name: string; place: number; drift: string }[] = [
  { icon: 'venues', name: 'Venues', place: -4, drift: '-14px' },
  { icon: 'events', name: 'Events', place: -3, drift: '10px' },
  { icon: 'tickets', name: 'Ticketing', place: -2, drift: '-6px' },
  { icon: 'permits', name: 'Permits', place: -1, drift: '14px' },
  { icon: 'schools', name: 'Schools', place: 0, drift: '-12px' },
  { icon: 'iconic', name: 'Iconic venues', place: 1, drift: '8px' },
  { icon: 'waste', name: 'Waste', place: 2, drift: '-10px' },
  { icon: 'cemetery', name: 'Cemeteries', place: 3, drift: '12px' },
  { icon: 'appts', name: 'Appointments', place: 4, drift: '-6px' },
];

@Component({
  selector: 'app-ultimate-platform',
  imports: [Icon, RevealOnScroll, RouterLink],
  templateUrl: './ultimate-platform.html',
  styleUrl: './ultimate-platform.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UltimatePlatform {
  protected readonly services = SERVICES;
  protected readonly comparison = [
    { before: 'One system for each service', after: '28 ready-made solutions, one platform' },
    { before: 'Customer records in every system', after: 'One customer record and one way to pay' },
    { before: 'Generic software, adapted for councils', after: 'Purpose-built for government' },
    { before: 'Go-live dates that move', after: '100% go-live record' },
    { before: 'Help in office hours', after: 'We support 24/7' },
  ];

  /** True while the nine services are drawn as one platform. */
  protected readonly merged = signal(false);

  private readonly diagram = viewChild.required<ElementRef<HTMLElement>>('diagram');
  private timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    const media = inject(MediaQueries);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (media.reducedMotion() || !('IntersectionObserver' in globalThis)) {
        this.merged.set(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          clearTimeout(this.timer);
          if (entry.isIntersecting) {
            this.merged.set(false);
            this.timer = setTimeout(() => this.show(true), FIRST_MERGE);
          }
        },
        { threshold: 0.4 },
      );
      observer.observe(this.diagram().nativeElement);
      destroyRef.onDestroy(() => {
        observer.disconnect();
        clearTimeout(this.timer);
      });
    });
  }

  private show(merged: boolean): void {
    this.merged.set(merged);
    this.timer = setTimeout(() => this.show(!merged), merged ? SHOW_MERGED : SHOW_APART);
  }
}
