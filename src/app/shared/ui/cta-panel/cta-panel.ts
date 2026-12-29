import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { SITE } from '../../../../content/site';
import { RegionStore } from '../../../core/state/region.store';
import { RevealOnScroll } from '../../directives/reveal-on-scroll';
import { Icon } from '../icon/icon';

/** The "See it working" panel that closes almost every page. */
@Component({
  selector: 'app-cta-panel',
  imports: [Icon, RevealOnScroll, RouterLink],
  templateUrl: './cta-panel.html',
  styleUrl: './cta-panel.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CtaPanel {
  private readonly regions = inject(RegionStore);
  protected readonly email = SITE.email;
  protected readonly phone = computed(() => this.regions.region().phone);
}
