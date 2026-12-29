import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { HEALTH_CHECK_FEATURE, MENUS } from '../../../../content/navigation';
import { Icon } from '../../../shared/ui/icon/icon';

/** The menu button and its sheet, shown where the desktop menus do not fit. */
@Component({
  selector: 'app-mobile-navigation',
  imports: [Icon, RouterLink],
  templateUrl: './mobile-navigation.html',
  styleUrl: './mobile-navigation.scss',
  host: {
    '(document:click)': 'closeFromOutside($event)',
    '(document:keydown.escape)': 'closeFromKeyboard()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MobileNavigation {
  protected readonly menus = MENUS;
  protected readonly healthCheck = HEALTH_CHECK_FEATURE;
  protected readonly isOpen = signal(false);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly button = viewChild.required<ElementRef<HTMLButtonElement>>('button');

  protected closeFromOutside(event: Event): void {
    if (event.target instanceof Node && !this.host.contains(event.target)) {
      this.isOpen.set(false);
    }
  }

  protected closeFromKeyboard(): void {
    if (this.isOpen()) {
      this.isOpen.set(false);
      this.button().nativeElement.focus();
    }
  }
}
