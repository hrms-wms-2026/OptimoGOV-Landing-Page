import type { Figure, TextItem } from '../page-content.types';
import type { Page } from '../page-registry';
import type { ServiceAreaId } from '../solutions/service-areas';

export interface CouncilStory {
  readonly council: string;
  readonly place: string;
  readonly image: string;
  /** Small photo on the tab. Only the featured stories have one. */
  readonly thumbnail?: string;
  readonly figure: Figure;
  readonly summary: string;
  readonly results: readonly TextItem[];
  readonly solutions: readonly ServiceAreaId[];
  /** Left out where the approved design has no page for the story. */
  readonly path?: Page['path'];
}

/** The stories on the resources page. The ones with a thumbnail are featured. */
export const COUNCIL_STORIES: readonly CouncilStory[] = [
  {
    council: 'Cardinia Shire Council',
    place: 'Victoria',
    image: '/assets/images/photos/resources.webp',
    thumbnail: '/assets/images/photos/resources-4.jpg',
    figure: { value: '100+', label: 'venues online' },
    summary:
      'Live since October 2025, connecting 100+ venues and 300+ facilities across five business areas.',
    results: [
      { title: '100+ venues and 300+ facilities', text: 'Booked and managed on one platform' },
      { title: '80+ staff trained', text: 'Ready for go-live' },
      { title: '7 integrations', text: 'In the project scope' },
      { title: 'Live since October 2025', text: 'Across five business areas' },
    ],
    solutions: ['venues'],
    path: '/story-cardinia.html',
  },
  {
    council: 'Christchurch City Council',
    place: 'New Zealand',
    image: '/assets/images/photos/resources-2.webp',
    thumbnail: '/assets/images/photos/resources-5.jpg',
    figure: { value: '13,000+', label: 'bookings in ten weeks' },
    summary:
      '276 locations moved onto one platform, with more than 13,000 bookings in the first ten weeks.',
    results: [
      { title: '276 locations, 1,620+ facilities', text: 'Unified on one platform' },
      { title: '13,000+ bookings', text: 'Within ten weeks of go-live' },
      { title: '5,000+ payments', text: 'Automated through digital workflows' },
      { title: '1,200+ self-service bookings', text: 'In the first month of the public portal' },
    ],
    solutions: ['venues'],
    path: '/story-christchurch.html',
  },
  {
    council: 'Mildura Sporting Precinct',
    place: 'Victoria',
    image: '/assets/images/photos/resources-3.webp',
    thumbnail: '/assets/images/photos/resources-6.jpg',
    figure: { value: '8,000+', label: 'bookings combined' },
    summary:
      'Two operations on one platform for nearly five years, with more than 8,000 bookings combined.',
    results: [
      { title: '369 bookable spaces', text: 'Across the precinct and council venues' },
      { title: '8,000+ bookings', text: 'Combined across both operations' },
      { title: '2,000+ registered clients', text: 'Booking online' },
      { title: 'Live since August 2021', text: 'Nearly five years on OptimoGov' },
    ],
    solutions: ['venues'],
    path: '/story-mildura-sp.html',
  },
  {
    council: 'North Sydney Council',
    place: 'New South Wales',
    image: '/assets/images/photos/resources-7.webp',
    figure: { value: '8 weeks', label: 'to go live' },
    summary: 'Eight weeks from start to go-live, against a 20-week baseline.',
    results: [
      { title: '8 weeks to go live', text: 'Against a 20-week baseline' },
      { title: '60% faster', text: 'Through streamlined, AI-assisted delivery' },
      { title: 'Your timetable', text: 'Set by scope, integrations and council capacity' },
    ],
    solutions: ['venues'],
  },
  {
    council: 'Toowoomba Regional Council',
    place: 'Queensland',
    image: '/assets/images/photos/resources-8.webp',
    figure: { value: '430+', label: 'bookings in month one' },
    summary: 'Phase one went live on 22 April 2026, connecting 12 venues and 229 assets.',
    results: [
      { title: '12 venues and 229 assets', text: 'Including 60 spaces in phase one' },
      { title: '430+ bookings', text: 'In the first month' },
      {
        title: 'Enterprise systems',
        text: 'Connected to finance, receipting, reporting and single sign-on',
      },
    ],
    solutions: ['venues'],
    path: '/story-toowoomba.html',
  },
  {
    council: 'Rural City of Wangaratta',
    place: 'Victoria',
    image: '/assets/images/photos/resources-9.webp',
    figure: { value: '52', label: 'facilities' },
    summary: 'A council of about 30,000 people running 52 facilities across four business areas.',
    results: [
      { title: '52 facilities', text: 'Across four business areas' },
      { title: '1 in 4 bookings online', text: 'With about 10% booking growth a year' },
      { title: 'Live since June 2023', text: 'The full booking lifecycle online' },
    ],
    solutions: ['venues'],
    path: '/story-wangaratta.html',
  },
  {
    council: 'Albury City Council',
    place: 'New South Wales',
    image: '/assets/images/photos/resources-10.webp',
    figure: { value: '32', label: 'venues' },
    summary:
      'Sporting grounds, parks, botanic gardens, community centres and meeting rooms on one platform.',
    results: [
      { title: '32 venues and 97 facilities', text: 'On one platform' },
      { title: 'From sport to weddings', text: 'Grounds, gardens, centres and meeting rooms' },
    ],
    solutions: ['venues'],
    path: '/story-albury.html',
  },
  {
    council: 'City of Port Phillip',
    place: 'Victoria',
    image: '/assets/images/photos/resources-11.webp',
    figure: { value: '2020', label: 'live since' },
    summary: 'Community venues, town halls, the Esplanade Market, outdoor events and sport.',
    results: [
      { title: 'Live since 2020', text: 'Replacing several legacy booking systems' },
      { title: 'One platform', text: 'Venues, town halls, markets, events and sport' },
    ],
    solutions: ['venues', 'events'],
    path: '/story-port-phillip.html',
  },
  {
    council: 'Wyndham City Council',
    place: 'Victoria',
    image: '/assets/images/photos/resources-12.webp',
    figure: { value: '280,000+', label: 'residents served' },
    summary: 'Online forms, paper forms and basic diaries replaced by one booking platform.',
    results: [
      { title: '280,000+ residents', text: 'Served across the city' },
      { title: 'One booking platform', text: 'Replacing online forms, paper forms and diaries' },
    ],
    solutions: ['venues'],
    path: '/story-wyndham.html',
  },
  {
    council: 'Mildura Rural City Council',
    place: 'Victoria',
    image: '/assets/images/photos/resources-13.webp',
    figure: { value: '43', label: 'venues' },
    summary: 'The original rollout: from manual bookings to online venue management.',
    results: [
      { title: '43 venues and 181 spaces', text: 'Managed online' },
      { title: '2,000+ bookings', text: 'Since September 2023' },
    ],
    solutions: ['venues'],
    path: '/story-mildura-rcc.html',
  },
];
