import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { Icon } from '../icon/icon';

/** Short points behind a tick. The --check-* properties set the size and colours. */
@Component({
  selector: 'app-check-list',
  imports: [Icon],
  template: `
    <ul>
      @for (item of items(); track item) {
        <li>
          <i><svg appIcon="check"></svg></i><span>{{ item }}</span>
        </li>
      }
    </ul>
  `,
  styleUrl: './check-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CheckList {
  readonly items = input.required<readonly string[]>();
}
