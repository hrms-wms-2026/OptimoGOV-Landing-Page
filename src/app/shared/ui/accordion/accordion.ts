import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { Question } from '../../../../content/page-content.types';
import { Icon } from '../icon/icon';

/** Questions that open and close. The first one starts open. */
@Component({
  selector: 'app-accordion',
  imports: [Icon],
  templateUrl: './accordion.html',
  styleUrl: './accordion.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Accordion {
  readonly items = input.required<readonly Question[]>();
}
