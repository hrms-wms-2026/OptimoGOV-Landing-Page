import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  Injector,
  afterNextRender,
  inject,
  signal,
} from '@angular/core';

import { REGIONS, RegionId } from '../../../../content/regions/regions';
import { RegionService } from '../../../core/services/region.service';
import { RegionStore } from '../../../core/state/region.store';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-region-selector',
  imports: [Icon],
  templateUrl: './region-selector.html',
  styleUrl: './region-selector.scss',
  host: {
    '(document:click)': 'closeFromOutside($event)',
    '(document:keydown.escape)': 'closeFromKeyboard()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegionSelector {
  protected readonly regions = REGIONS;
  protected readonly current = inject(RegionStore).region;
  protected readonly isOpen = signal(false);

  private readonly service = inject(RegionService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);

  protected toggle(event: MouseEvent): void {
    this.isOpen.update((open) => !open);
    // A click made with the keyboard has no click count.
    if (this.isOpen() && event.detail === 0) {
      this.focusCurrent();
    }
  }

  protected openFromKeyboard(event: Event): void {
    event.preventDefault();
    this.isOpen.set(true);
    this.focusCurrent();
  }

  protected choose(id: RegionId): void {
    this.service.select(id);
    this.close();
    this.toggleButton()?.focus({ preventScroll: true });
  }

  protected move(event: Event, step: 1 | -1): void {
    event.preventDefault();
    const options = this.options();
    const index = options.findIndex((option) => option === event.target);
    options.at((index + step) % options.length)?.focus();
  }

  protected close(): void {
    this.isOpen.set(false);
  }

  protected closeFromOutside(event: Event): void {
    if (event.target instanceof Node && !this.host.contains(event.target)) {
      this.close();
    }
  }

  protected closeFromKeyboard(): void {
    if (this.isOpen()) {
      this.close();
      this.toggleButton()?.focus();
    }
  }

  /** The list is hidden until the next render, and a hidden button can't take focus. */
  private focusCurrent(): void {
    afterNextRender(
      () => {
        const options = this.options();
        (options.find((option) => option.ariaPressed === 'true') ?? options[0]).focus();
      },
      { injector: this.injector },
    );
  }

  private toggleButton(): HTMLElement | null {
    return this.host.querySelector('.toggle');
  }

  private options(): HTMLButtonElement[] {
    return [...this.host.querySelectorAll<HTMLButtonElement>('li button')];
  }
}
