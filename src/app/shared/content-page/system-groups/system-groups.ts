import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { SystemGroup } from '../../../../content/page-content.types';
import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-system-groups',
  imports: [Icon],
  templateUrl: './system-groups.html',
  styleUrl: './system-groups.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SystemGroups {
  readonly items = input.required<readonly SystemGroup[]>();
}
