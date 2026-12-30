import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Row } from '../../../../content/page-content.types';
import { UrlPipe } from '../../pipes/url.pipe';

/** A title on the left and its explanation on the right. */
@Component({
  selector: 'app-text-rows',
  imports: [RouterLink, UrlPipe],
  templateUrl: './text-rows.html',
  styleUrl: './text-rows.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TextRows {
  readonly items = input.required<readonly Row[]>();
}
