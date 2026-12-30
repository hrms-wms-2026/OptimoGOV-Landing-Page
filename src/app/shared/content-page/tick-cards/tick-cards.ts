import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-tick-cards',
  imports: [Icon],
  templateUrl: './tick-cards.html',
  styleUrl: './tick-cards.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TickCards {
  readonly items = input.required<readonly string[]>();
}
