import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: '52 facilities, one platform.',
    title: 'Rural City of Wangaratta',
    lead: 'A council of about 30,000 people running 24 venues across four business areas, with the full booking lifecycle online since June 2023. Here is how a smaller team manages 52 facilities from one platform.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/tennis-courts-seen-from-above.webp',
      alt: 'Tennis courts seen from above',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '52', label: 'facilities across 24 venues' },
        { value: '4', label: 'business areas' },
        { value: '1 in 4', label: 'bookings made online' },
        { value: '~10%', label: 'booking growth each year' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Rural City of Wangaratta' },
        { title: 'Location', text: 'Victoria' },
        { title: 'Population', text: 'About 30,000' },
        { title: 'Live since', text: 'June 2023' },
        {
          title: 'Business areas',
          text: 'Community and recreation, open space, sporting grounds, aviation',
        },
        { title: 'Connected to', text: 'The council finance system and council sign-in' },
      ],
      solutions: [
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Parks & Open Spaces', href: '/parks-open-spaces.html' },
        { label: 'Seasonal Sports Allocations', href: '/seasonal-sports.html' },
        { label: 'Casual Sports & Recreation', href: '/casual-sports.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Wangaratta looks after an unusually varied portfolio for its size, from halls and ovals to a velodrome and an aerodrome. That variety usually means spreadsheets, paper forms, emails and separate diaries. The council wanted one trusted system that handled it all.',
      changes: [
        '52 facilities across 24 venues on one platform',
        'Casual and regular booking portals, plus online payments',
        'Online and staff bookings in one calendar, under the same rules',
        'Discovery, request, payment and confirmation, all online',
      ],
      results: [
        'About 10% more bookings every year',
        'Almost one in four bookings made online',
        'Community groups, not-for-profits and clubs make up more than half of active clients',
      ],
      published:
        'First published on optimogov.com on 5 June 2026. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Mildura Sporting Precinct', href: '/story-mildura-sp.html' },
        { label: 'Mildura Rural City Council', href: '/story-mildura-rcc.html' },
        { label: 'Albury City Council', href: '/story-albury.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
