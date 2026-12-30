import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  input,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';

import { HEALTH_CHECK_FEATURE, MENUS, Menu } from '../../../../content/navigation';
import { MediaQueries } from '../../../core/services/media-queries';
import { Icon } from '../../../shared/ui/icon/icon';

const CLOSE_DELAY = 200;
/** Space kept between a panel and the edge of the window. */
const EDGE = 16;

/** Desktop menus. They open on hover, click or keyboard, one at a time. */
@Component({
  selector: 'app-mega-menu',
  imports: [Icon, RouterLink],
  templateUrl: './mega-menu.html',
  styleUrl: './mega-menu.scss',
  host: {
    '(document:click)': 'closeFromOutside($event)',
    '(document:keydown.escape)': 'closeFromKeyboard()',
    '(focusout)': 'closeWhenFocusLeaves($event)',
    '(window:resize)': 'place()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MegaMenu {
  readonly currentGroup = input<string>();

  protected readonly menus = MENUS;
  protected readonly healthCheck = HEALTH_CHECK_FEATURE;
  protected readonly openId = signal<Menu['id'] | null>(null);
  /** Left edge of the open panel, which lines up with its button. */
  protected readonly left = signal(0);

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly document = inject(DOCUMENT);
  private readonly media = inject(MediaQueries);
  private closeTimer: ReturnType<typeof setTimeout> | undefined;
  private openedByHover = false;

  protected isCurrent(menu: Menu): boolean {
    return (menu.groups as readonly string[]).includes(this.currentGroup() ?? '');
  }

  protected hover(menu: Menu): void {
    if (!this.media.canHover()) {
      return;
    }
    this.stay();
    if (this.openId() !== menu.id) {
      this.open(menu);
      this.openedByHover = true;
    }
  }

  protected leave(): void {
    if (this.media.canHover()) {
      this.stay();
      this.closeTimer = setTimeout(() => this.close(), CLOSE_DELAY);
    }
  }

  protected stay(): void {
    clearTimeout(this.closeTimer);
  }

  /** The first click on a menu that hovering opened keeps it open instead of closing it. */
  protected toggle(menu: Menu): void {
    if (this.openId() === menu.id && !this.openedByHover) {
      this.close();
    } else {
      this.open(menu);
    }
    this.openedByHover = false;
  }

  protected close(): void {
    this.stay();
    this.openId.set(null);
    this.openedByHover = false;
  }

  protected closeFromOutside(event: Event): void {
    if (event.target instanceof Node && !this.host.contains(event.target)) {
      this.close();
    }
  }

  protected closeFromKeyboard(): void {
    const id = this.openId();
    if (id) {
      this.close();
      this.button(id)?.focus();
    }
  }

  protected closeWhenFocusLeaves(event: FocusEvent): void {
    if (event.relatedTarget instanceof Node && !this.host.contains(event.relatedTarget)) {
      this.close();
    }
  }

  protected place(): void {
    const id = this.openId();
    const button = id && this.button(id);
    const panel = id && this.host.querySelector<HTMLElement>(`#menu-${id}`);
    const bar = panel && panel.offsetParent;
    if (!button || !panel || !bar) {
      return;
    }
    const barLeft = bar.getBoundingClientRect().left + bar.clientLeft;
    const wanted = button.getBoundingClientRect().left - bar.getBoundingClientRect().left - 18;
    const furthest = this.document.documentElement.clientWidth - EDGE - panel.offsetWidth - barLeft;
    this.left.set(Math.max(EDGE - barLeft, Math.min(wanted, furthest)));
  }

  private open(menu: Menu): void {
    this.stay();
    this.openId.set(menu.id);
    this.place();
  }

  private button(id: Menu['id']): HTMLElement | null {
    return this.host.querySelector(`#menu-button-${id}`);
  }
}
