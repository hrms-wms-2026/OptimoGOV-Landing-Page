import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  signal,
  viewChild,
} from '@angular/core';

import { Icon } from '../icon/icon';

/** Shows a video over the page. The file is only requested once a visitor opens it. */
@Component({
  selector: 'app-video-modal',
  imports: [Icon],
  templateUrl: './video-modal.html',
  styleUrl: './video-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoModal {
  readonly src = input.required<string>();
  readonly label = input.required<string>();

  protected readonly isOpen = signal(false);
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  /** Call from a click or key press: browsers only allow sound after one. */
  open(): void {
    this.isOpen.set(true);
    this.dialog().nativeElement.showModal();
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) {
      this.close();
    }
  }
}
