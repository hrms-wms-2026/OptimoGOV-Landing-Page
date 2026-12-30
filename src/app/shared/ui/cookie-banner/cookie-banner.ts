import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  ElementRef,
  afterRenderEffect,
  inject,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { type ConsentChoice, ConsentService } from '../../../core/services/consent.service';

@Component({
  selector: 'app-cookie-banner',
  imports: [RouterLink],
  templateUrl: './cookie-banner.html',
  styleUrl: './cookie-banner.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CookieBanner {
  protected readonly consent = inject(ConsentService);
  private readonly document = inject(DOCUMENT);
  private readonly banner = viewChild<ElementRef<HTMLElement>>('banner');
  /** What the visitor used to open the banner again. */
  private opener: HTMLElement | null = null;

  constructor() {
    // On a first visit the banner leaves the focus alone. Only a visitor who asked for it is moved.
    afterRenderEffect(() => {
      const banner = this.banner()?.nativeElement;
      if (this.consent.reopened() > 0 && banner) {
        this.opener = this.document.activeElement as HTMLElement | null;
        banner.focus();
      }
    });
  }

  protected answer(choice: ConsentChoice): void {
    this.consent.answer(choice);
    this.opener?.focus({ preventScroll: true });
    this.opener = null;
  }
}
