import { ChangeDetectionStrategy, Component, output } from '@angular/core';

import { CAPABILITIES, FEATURES } from '../../../../content/pages/platform';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { CheckList } from '../../../shared/ui/check-list/check-list';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-capability-cards',
  imports: [CheckList, Icon, RevealOnScroll],
  templateUrl: './capability-cards.html',
  styleUrl: './capability-cards.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CapabilityCards {
  /** Position of the capability the visitor picked. */
  readonly picked = output<number>();

  protected readonly capabilities = CAPABILITIES;
  protected readonly features = FEATURES;
  protected readonly featureCount = FEATURES.reduce((sum, { labels }) => sum + labels.length, 0);
}
