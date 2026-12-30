import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import type { TextItem } from '../../../../content/page-content.types';
import { SITE } from '../../../../content/site';
import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';
import { Icon } from '../../../shared/ui/icon/icon';

/** Layout of the policy pages. */
@Component({
  selector: 'app-policy-layout',
  imports: [CtaPanel, Icon, RouterLink, RouterLinkActive],
  templateUrl: './policy-layout.html',
  styleUrl: './policy-layout.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PolicyLayout {
  /** Grey opening words of the main heading. */
  readonly opening = input.required<string>();
  readonly title = input.required<string>();
  readonly lead = input.required<string>();
  readonly items = input.required<readonly TextItem[]>();
  readonly help = input.required<TextItem>();
  protected readonly email = SITE.email;
}
