import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TabList } from '../../../shared/directives/tab-list';
import { Icon } from '../../../shared/ui/icon/icon';

@Component({
  selector: 'app-platform-hero',
  imports: [Icon, RouterLink, TabList],
  templateUrl: './platform-hero.html',
  styleUrl: './platform-hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PlatformHero {
  protected readonly services = [
    {
      label: 'Halls',
      name: 'Community halls',
      text: 'Hire, pay and confirm online.',
      image: 'community-halls',
    },
    {
      label: 'Pools',
      name: 'Aquatics and leisure',
      text: 'Lanes, lessons and memberships.',
      image: 'aquatics-and-leisure',
    },
    {
      label: 'Parks',
      name: 'Parks and open spaces',
      text: 'Picnics, permits and outdoor events.',
      image: 'parks-and-open-spaces',
    },
    {
      label: 'Libraries',
      name: 'Library rooms',
      text: 'Study and meeting rooms, booked in seconds.',
      image: 'library-rooms-2',
    },
    {
      label: 'Theatres',
      name: 'Performing arts',
      text: 'Seats, shows and venue hire.',
      image: 'performing-arts',
    },
    {
      label: 'Markets',
      name: 'Events and markets',
      text: 'Stalls, permits and festival days.',
      image: 'events-and-markets',
    },
    {
      label: 'Waste',
      name: 'Waste collection',
      text: 'Bulky pickups booked by residents.',
      image: 'waste-collection',
    },
  ];
  protected readonly current = signal(this.services[0]);

  /** With a mouse, pointing at a service is enough to see its photo. */
  protected preview(event: PointerEvent, service: (typeof this.services)[number]): void {
    if (event.pointerType === 'mouse') {
      this.current.set(service);
    }
  }
}
