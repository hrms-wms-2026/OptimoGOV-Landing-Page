import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { Figure } from '../../../../content/page-content.types';

/** Headline numbers between two lines. */
@Component({
  selector: 'app-figure-row',
  templateUrl: './figure-row.html',
  styleUrl: './figure-row.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FigureRow {
  readonly items = input.required<readonly Figure[]>();
}
