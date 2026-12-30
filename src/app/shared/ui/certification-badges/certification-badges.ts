import { ChangeDetectionStrategy, Component } from '@angular/core';

import { RevealOnScroll } from '../../directives/reveal-on-scroll';

/** Independent certifications and where OptimoGov is hosted. */
@Component({
  selector: 'app-certification-badges',
  imports: [RevealOnScroll],
  templateUrl: './certification-badges.html',
  styleUrl: './certification-badges.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CertificationBadges {
  protected readonly certifications = [
    { name: 'ISO 27001', status: 'Certified', image: 'iso-27001-logo' },
    { name: 'SOC 2 Type II', status: 'Report available', image: 'soc-2-type-ii-logo' },
    { name: 'SOC 1 Type I', status: 'Report available', image: 'soc-1-type-i-logo' },
    { name: 'PCI DSS', status: 'Compliant', image: 'pci-dss-logo' },
  ];
}
