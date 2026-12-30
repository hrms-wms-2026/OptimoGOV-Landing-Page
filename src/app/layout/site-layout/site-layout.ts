import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, afterNextRender, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { AnalyticsService } from '../../core/services/analytics.service';
import { LeadSourceService } from '../../core/services/lead-source.service';
import { CookieBanner } from '../../shared/ui/cookie-banner/cookie-banner';
import { Footer } from '../footer/footer';
import { Header } from '../header/header';

/** The parts that stay on screen while the page between them changes. */
@Component({
  selector: 'app-site-layout',
  imports: [CookieBanner, Footer, Header, RouterOutlet],
  templateUrl: './site-layout.html',
  styleUrl: './site-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteLayout {
  constructor() {
    // Starts listening for consent. It loads nothing by itself.
    inject(AnalyticsService);
    const leadSource = inject(LeadSourceService);
    afterNextRender(() => leadSource.remember());
    // Keeps linked sections clear of the fixed header.
    inject(ViewportScroller).setOffset([0, 90]);
  }

  /** A plain "#content" link would resolve against <base href="/"> and leave the page. */
  protected skipToContent(event: Event, content: HTMLElement): void {
    event.preventDefault();
    content.focus();
  }
}
