import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CtaPanel } from '../../../shared/ui/cta-panel/cta-panel';
import { HealthCheckBanner } from '../../../shared/ui/health-check-banner/health-check-banner';
import { Certifications } from '../certifications/certifications';
import { CouncilLogos } from '../council-logos/council-logos';
import { CouncilResults } from '../council-results/council-results';
import { Hero } from '../hero/hero';
import { PlatformOverview } from '../platform-overview/platform-overview';
import { ServiceAreas } from '../service-areas/service-areas';
import { UltimatePlatform } from '../ultimate-platform/ultimate-platform';

@Component({
  selector: 'app-home-page',
  imports: [
    Certifications,
    CouncilLogos,
    CouncilResults,
    CtaPanel,
    HealthCheckBanner,
    Hero,
    PlatformOverview,
    ServiceAreas,
    UltimatePlatform,
  ],
  template: `
    <app-hero (explore)="serviceAreas.focus()" />
    <app-service-areas #serviceAreas />
    <app-council-logos />
    <app-ultimate-platform />
    <app-platform-overview />
    <app-council-results />
    <app-health-check-banner />
    <app-certifications />
    <app-cta-panel />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomePage {}
