import { ChangeDetectionStrategy, Component, input, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Figure, Href, Link } from '../../../../content/page-content.types';
import { UrlPipe } from '../../pipes/url.pipe';
import { Dialog } from '../dialog/dialog';
import { Icon } from '../icon/icon';

export interface Detail {
  readonly image: string;
  readonly title: string;
  readonly subtitle: string;
  readonly figure?: Figure;
  readonly intro: string;
  /** Items with an address are links, the others get a tick. */
  readonly items: readonly {
    readonly title: string;
    readonly text?: string;
    readonly href?: Href;
  }[];
  readonly note?: string;
  readonly related?: readonly Link[];
  /** The first one is the yellow button. */
  readonly actions: readonly Link[];
}

/** Side panel with the details of a service area or a council story. */
@Component({
  selector: 'app-detail-panel',
  imports: [Dialog, Icon, RouterLink, UrlPipe],
  templateUrl: './detail-panel.html',
  styleUrl: './detail-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DetailPanel {
  readonly detail = input.required<Detail>();
  private readonly dialog = viewChild.required(Dialog);

  open(): void {
    this.dialog().open();
  }
}
