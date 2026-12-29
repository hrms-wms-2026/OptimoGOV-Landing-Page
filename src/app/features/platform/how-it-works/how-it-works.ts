import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { TabList } from '../../../shared/directives/tab-list';
import { Icon } from '../../../shared/ui/icon/icon';

/** Three ideas, each with a small drawing of the product beside it. */
@Component({
  selector: 'app-how-it-works',
  imports: [Icon, RevealOnScroll, TabList],
  templateUrl: './how-it-works.html',
  styleUrl: './how-it-works.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HowItWorks {
  protected readonly ideas = [
    {
      title: 'Specialist journeys',
      text: 'Customer and officer experiences reflect what each department actually needs.',
    },
    {
      title: 'Shared foundation',
      text: 'Common records, reusable integrations and connected reporting cut duplicated admin.',
    },
    {
      title: 'Phased adoption',
      text: 'Add departments when you are ready, on the same underlying platform.',
    },
  ];
  protected readonly current = signal(0);

  protected readonly forms = [
    {
      icon: 'venues',
      title: 'Hall hire',
      fields: [
        ['Date', 'Sat 19 Dec'],
        ['Guests', '40'],
        ['Alcohol served', null],
      ],
    },
    {
      icon: 'waste',
      title: 'Bulky waste pickup',
      fields: [
        ['Address', '12 River St'],
        ['Items', 'Sofa, fridge'],
        ['Collection day', 'Tue 22 Dec'],
      ],
    },
  ] as const;

  protected readonly requests = [
    { icon: 'venues', name: 'Hall hire' },
    { icon: 'permits', name: 'Market permit' },
    { icon: 'waste', name: 'Bin pickup' },
  ] as const;

  protected readonly record = [
    { name: 'Main hall booking', status: 'Confirmed', settled: true },
    { name: 'Night market stall', status: 'Approved', settled: true },
    { name: 'Bulky waste pickup', status: 'Booked', settled: false },
  ];

  protected readonly departments = [
    { icon: 'venues', name: 'Venues & spaces', status: 'Live' },
    { icon: 'events', name: 'Events', status: 'Live' },
    { icon: 'permits', name: 'Permits', status: 'Next' },
    { icon: 'waste', name: 'Waste', status: 'When ready' },
  ] as const;
}
