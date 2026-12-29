import { ChangeDetectionStrategy, Component, ElementRef, input, viewChild } from '@angular/core';

import { Icon } from '../icon/icon';

/**
 * A panel that slides in from the side. The native dialog keeps the keyboard inside it, closes on
 * Escape and gives focus back to the control that opened it.
 */
@Component({
  selector: 'app-drawer',
  imports: [Icon],
  templateUrl: './drawer.html',
  styleUrl: './drawer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Drawer {
  /** Id of the heading inside the panel. */
  readonly labelledBy = input.required<string>();
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  open(): void {
    const dialog = this.dialog().nativeElement;
    if (!dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
    }
  }

  close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    const box = this.dialog().nativeElement.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    if (event.target === this.dialog().nativeElement && !inside) {
      this.close();
    }
  }
}
