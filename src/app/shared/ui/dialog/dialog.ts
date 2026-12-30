import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  output,
  viewChild,
} from '@angular/core';

import { Icon } from '../icon/icon';

/**
 * The one popup of the site: a panel at the side, a window in the middle, or a video. The native
 * dialog keeps the keyboard inside it, closes on Escape and gives focus back to the control that
 * opened it.
 */
@Component({
  selector: 'app-dialog',
  imports: [Icon],
  templateUrl: './dialog.html',
  styleUrl: './dialog.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dialog {
  readonly look = input<'side' | 'window' | 'video'>('side');
  /** Id of the heading inside the popup. Use label when there is no heading. */
  readonly labelledBy = input<string>();
  readonly label = input<string>();
  readonly closeLabel = input('Close');
  readonly closed = output();

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  /** Call from a click or key press: browsers only allow sound after one. */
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
    const dialog = this.dialog().nativeElement;
    const box = dialog.getBoundingClientRect();
    const inside =
      event.clientX >= box.left &&
      event.clientX <= box.right &&
      event.clientY >= box.top &&
      event.clientY <= box.bottom;
    // The video popup is see-through around the video, so a click there closes it too.
    if (event.target === dialog && (!inside || this.look() === 'video')) {
      this.close();
    }
  }
}
