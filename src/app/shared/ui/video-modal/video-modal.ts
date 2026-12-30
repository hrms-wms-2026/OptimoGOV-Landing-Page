import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  input,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

import { Dialog } from '../dialog/dialog';

/** The platform overview video. The file is only requested once a visitor opens it. */
@Component({
  selector: 'app-video-modal',
  imports: [Dialog],
  templateUrl: './video-modal.html',
  styleUrl: './video-modal.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VideoModal {
  /** An address ending in this fragment, such as #video, opens the video. */
  readonly fragment = input<string>();

  protected readonly isOpen = signal(false);
  private readonly dialog = viewChild.required(Dialog);

  constructor() {
    const route = inject(ActivatedRoute);
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      route.fragment.pipe(takeUntilDestroyed(destroyRef)).subscribe((fragment) => {
        if (fragment && fragment === this.fragment()) {
          this.open();
        }
      });
    });
  }

  open(): void {
    this.isOpen.set(true);
    this.dialog().open();
  }
}
