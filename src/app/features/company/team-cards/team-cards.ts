import { ChangeDetectionStrategy, Component } from '@angular/core';

import { TEAM } from '../../../../content/pages/team';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-team-cards',
  imports: [Icon],
  templateUrl: './team-cards.html',
  styleUrl: './team-cards.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TeamCards {
  protected readonly team = TEAM;
}
