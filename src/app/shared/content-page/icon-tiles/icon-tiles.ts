import { ChangeDetectionStrategy, Component, booleanAttribute, input } from '@angular/core';

import type { Tile } from '../../../../content/page-content.types';
import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-icon-tiles',
  imports: [Icon],
  templateUrl: './icon-tiles.html',
  styleUrl: './icon-tiles.scss',
  host: { '[class.stacked]': 'stacked()' },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconTiles {
  readonly items = input.required<readonly Tile[]>();
  /** One under the other on tablets, not only on phones. */
  readonly stacked = input(false, { transform: booleanAttribute });
}
