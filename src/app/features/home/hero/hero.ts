import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  computed,
  effect,
  inject,
  output,
  signal,
} from '@angular/core';

import { MediaQueries } from '../../../core/services/media-queries';
import { Icon } from '../../../shared/ui/icon/icon';
import { VideoModal } from '../../../shared/ui/video-modal/video-modal';

const INTERVAL = 6000;

/** Supplied photos, and the part of each one that phones keep in view. */
const PHOTOS = [
  { name: 'venues', mobilePosition: '62% 40%' },
  { name: 'events', mobilePosition: '6% 40%' },
  { name: 'tickets', mobilePosition: '50% 40%' },
  { name: 'permits', mobilePosition: '24% 40%' },
  { name: 'schools', mobilePosition: '78% 40%' },
  { name: 'iconic', mobilePosition: '30% 40%' },
  { name: 'waste', mobilePosition: '78% 40%' },
  { name: 'cemetery', mobilePosition: '66% 60%' },
  { name: 'appts', mobilePosition: '92% 40%' },
];

@Component({
  selector: 'app-hero',
  imports: [Icon, VideoModal],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  readonly explore = output();

  protected readonly photos = PHOTOS;
  protected readonly current = signal(0);
  /** Photos up to this one are loaded. The next one is fetched while the one before it shows. */
  protected readonly loadedTo = signal(0);
  protected readonly paused = signal(false);

  private readonly canPlay = signal(false);
  private readonly visible = signal(true);
  private readonly pageVisible = signal(true);
  private readonly playing = computed(
    () => this.canPlay() && this.visible() && this.pageVisible() && !this.paused(),
  );

  constructor() {
    const document = inject(DOCUMENT);
    const host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const media = inject(MediaQueries);
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (media.reducedMotion()) {
        return;
      }
      this.canPlay.set(true);

      const onVisibility = () => this.pageVisible.set(!document.hidden);
      document.addEventListener('visibilitychange', onVisibility);
      destroyRef.onDestroy(() => document.removeEventListener('visibilitychange', onVisibility));

      if ('IntersectionObserver' in globalThis) {
        const observer = new IntersectionObserver(([entry]) =>
          this.visible.set(entry.isIntersecting),
        );
        observer.observe(host);
        destroyRef.onDestroy(() => observer.disconnect());
      }
    });

    effect((onCleanup) => {
      if (this.playing()) {
        this.loadNext();
        const timer = setInterval(() => {
          this.current.update((index) => (index + 1) % PHOTOS.length);
          this.loadNext();
        }, INTERVAL);
        onCleanup(() => clearInterval(timer));
      }
    });
  }

  protected goToSolutions(event: Event): void {
    event.preventDefault();
    this.explore.emit();
  }

  private loadNext(): void {
    this.loadedTo.update((index) => Math.max(index, this.current() + 1));
  }
}
