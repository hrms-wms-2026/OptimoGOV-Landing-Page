import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { TextItem } from '../../../../content/page-content.types';

@Component({
  selector: 'app-step-list',
  templateUrl: './step-list.html',
  styleUrl: './step-list.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepList {
  readonly items = input.required<readonly TextItem[]>();
}
