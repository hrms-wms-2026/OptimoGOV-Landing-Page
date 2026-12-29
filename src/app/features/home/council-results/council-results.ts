import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import type { Page } from '../../../../content/page-registry';
import { RevealOnScroll } from '../../../shared/directives/reveal-on-scroll';
import { Icon } from '../../../shared/ui/icon/icon';

interface Story {
  readonly council: string;
  readonly place: string;
  readonly figure: string;
  readonly result: string;
  readonly path: Page['path'];
  readonly image: string;
  readonly alt: string;
}

const STORIES: readonly Story[] = [
  {
    council: 'Cardinia Shire Council',
    place: 'Victoria',
    figure: 'Same day',
    result: 'confirmations, down from 23 days',
    path: '/story-cardinia.html',
    image: 'a-theatre-with-rows-of-red-seats-facing-the',
    alt: 'A theatre with rows of red seats facing the stage',
  },
  {
    council: 'Christchurch City Council',
    place: 'New Zealand',
    figure: '13,000+',
    result: 'bookings in the first ten weeks',
    path: '/story-christchurch.html',
    image: 'a-row-of-heritage-shopfronts-against-a-blue',
    alt: 'A row of heritage shopfronts against a blue sky',
  },
  {
    council: 'Toowoomba Regional Council',
    place: 'Queensland',
    figure: '430+',
    result: 'new bookings in the first month',
    path: '/story-toowoomba.html',
    image: 'a-bright-meeting-room-with-chairs-and-tall',
    alt: 'A bright meeting room with chairs and tall windows',
  },
];

@Component({
  selector: 'app-council-results',
  imports: [Icon, RevealOnScroll, RouterLink],
  templateUrl: './council-results.html',
  styleUrl: './council-results.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CouncilResults {
  protected readonly stories = STORIES;
}
