import { DOCUMENT, Location } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  computed,
  inject,
  signal,
} from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter, map } from 'rxjs';

import { PAGES } from '../../../content/page-registry';
import { MegaMenu } from './mega-menu/mega-menu';
import { MobileNavigation } from './mobile-navigation/mobile-navigation';
import { RegionSelector } from './region-selector/region-selector';

@Component({
  selector: 'app-header',
  imports: [MegaMenu, MobileNavigation, RegionSelector, RouterLink],
  templateUrl: './header.html',
  styleUrl: './header.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Header {
  private readonly location = inject(Location);
  private readonly url = toSignal(
    inject(Router).events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.location.path() },
  );
  private readonly scrolled = signal(false);

  private readonly page = computed(() => {
    const path = this.url().split(/[?#]/)[0] || '/';
    return PAGES.find((page) => page.path === path);
  });
  protected readonly isHome = computed(() => this.page()?.id === 'home');
  protected readonly group = computed(() => this.page()?.group);
  /** Home always shows the floating bar, because its header sits on a dark photo. */
  protected readonly floating = computed(() => this.isHome() || this.scrolled());

  constructor() {
    const view = inject(DOCUMENT).defaultView;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const update = () => this.scrolled.set((view?.scrollY ?? 0) > 24);
      view?.addEventListener('scroll', update, { passive: true });
      destroyRef.onDestroy(() => view?.removeEventListener('scroll', update));
      update();
    });
  }
}
