import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-platform-overview',
  imports: [Icon, RevealOnScroll, RouterLink],
  templateUrl: './platform-overview.html',
  styleUrl: './platform-overview.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformOverview {
  protected readonly journeys = [
    {
      name: 'Community venue hire',
      image: '/assets/images/photos/two-people-setting-up-tables-and-chairs-in-a.webp',
      alt: 'Two people setting up tables and chairs in a community hall',
      steps: [
        'Choose a space, date and time',
        'Check capacity and conditions',
        'Add extra services',
        'Get booking and payment details',
      ],
    },
    {
      name: 'Seasonal sports allocations',
      image: '/assets/images/photos/a-community-football-team-training-on-a.webp',
      alt: 'A community football team training on a sports ground',
      steps: [
        'Apply for the season',
        'Share club and usage details',
        'Council reviews and approves',
        'Get your allocation and charges',
      ],
    },
  ];
}
