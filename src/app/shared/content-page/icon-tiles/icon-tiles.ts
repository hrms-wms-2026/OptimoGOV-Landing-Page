import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import type { Tile } from '../../../../content/page-content.types';
import { Icon } from '../../ui/icon/icon';

@Component({
  selector: 'app-icon-tiles',
  imports: [Icon],
  templateUrl: './icon-tiles.html',
  styleUrl: './icon-tiles.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconTiles {
  readonly items = input.required<readonly Tile[]>();
}
