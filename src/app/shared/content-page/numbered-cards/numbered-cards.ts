import { DecimalPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { TextItem } from '../../../../content/page-content.types';

@Component({
  selector: 'app-numbered-cards',
  imports: [DecimalPipe],
  templateUrl: './numbered-cards.html',
  styleUrl: './numbered-cards.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NumberedCards {
  readonly items = input.required<readonly TextItem[]>();
  readonly columns = input<2 | 3>(2);
}
