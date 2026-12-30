import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

import type { Figure } from '../../../../content/page-content.types';

/** Headline numbers between two lines. */
@Component({
  selector: 'app-figure-row',
  templateUrl: './figure-row.html',
  styleUrl: './figure-row.scss',
  host: { '[class.stacked]': 'stacked()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FigureRow {
  readonly items = input.required<readonly Figure[]>();
  /** One under the other on tablets, not only on phones. */
  readonly stacked = input(false, { transform: booleanAttribute });
}
