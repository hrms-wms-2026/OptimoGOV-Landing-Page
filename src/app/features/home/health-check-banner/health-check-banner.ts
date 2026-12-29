import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-health-check-banner',
  imports: [Icon, RevealOnScroll, RouterLink],
  templateUrl: './health-check-banner.html',
  styleUrl: './health-check-banner.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HealthCheckBanner {}
