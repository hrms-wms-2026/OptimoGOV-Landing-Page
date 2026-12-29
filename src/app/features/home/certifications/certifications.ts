import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { CertificationBadges } from '../../../shared/ui/certification-badges/certification-badges';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-certifications',
  imports: [CertificationBadges, Icon, RevealOnScroll, RouterLink],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Certifications {
  protected readonly figures = [
    { value: '60+', label: 'local governments use OptimoGov' },
    { value: '2004', label: 'core team working together since' },
    { value: '100%', label: 'go-live record, at a fixed price' },
  ];

  protected readonly awards = [
    {
      image: 'corporate-livewire-innovation-and-excellence',
      alt: 'Corporate LiveWire Innovation and Excellence Awards 2021 badge',
      title:
        'Event Management Solution of the Year, Corporate LiveWire Innovation & Excellence Awards 2021',
    },
    {
      image: 'global-100-2021-winner-badge',
      alt: 'Global 100 2021 Winner badge',
      title: 'Most Innovative Venue & Event Management Solution, Global 100, 2021',
    },
    {
      image: 'corporate-vision-technology-innovator-awards',
      alt: 'Corporate Vision Technology Innovator Awards badge',
      title:
        'Best Sport & Leisure Event Software Company, London, Corporate Vision Technology Innovator Awards 2021',
    },
    {
      image: 'west-london-business-awards-2023-winner',
      alt: 'West London Business Awards 2023 Winner badge',
      title: 'Winner, West London Business Awards 2023',
    },
  ];
}
