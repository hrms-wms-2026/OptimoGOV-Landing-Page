import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: '430+ bookings in month one.',
    title: 'Toowoomba Regional Council',
    lead: 'Phase one brought 12 community venues and 229 bookable assets onto one platform, live since 22 April 2026. Here is how Toowoomba Regional Council took more than 430 bookings in its first month and what comes next.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-bright-meeting-room-with-chairs-and-tall-2.webp',
      alt: 'A bright meeting room with chairs and tall windows',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '12', label: 'community venues live' },
        { value: '229', label: 'bookable assets, including 60 spaces' },
        { value: '430+', label: 'new bookings in the first month' },
        { value: '550+', label: 'active clients' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Toowoomba Regional Council' },
        { title: 'Location', text: 'Queensland' },
        { title: 'Population', text: 'About 186,000' },
        { title: 'Live since', text: '22 April 2026, phase one: community venues' },
        {
          title: 'Integrations',
          text: 'TechnologyOne, Pathway receipting, Power BI, Azure (Entra) single sign-on',
        },
      ],
      solutions: [
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Library Rooms', href: '/library-rooms.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Each venue had its own booking rules, pricing, paperwork and contacts. Residents met inconsistent processes, and staff dealt with manual admin, scattered records and little view of activity across the portfolio.',
      changes: [
        '12 venues: cultural centres, halls, libraries, outdoor spaces and the cycle hub',
        '229 bookable assets, from spaces to keys and equipment',
        '370 sellable items, 25+ event packages and 14 questionnaires',
        'Consistent pricing and terms, with clean data for reporting and finance',
        'The first phase of a multi-phase program',
      ],
      results: [
        '430+ new bookings in the first month live',
        '1,300+ bookings managed, including migrated history',
        '550+ active clients and 1,300+ contacts in one system',
      ],
      published:
        'First published on optimogov.com on 24 June 2026. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Rural City of Wangaratta', href: '/story-wangaratta.html' },
        { label: 'Mildura Sporting Precinct', href: '/story-mildura-sp.html' },
        { label: 'Mildura Rural City Council', href: '/story-mildura-rcc.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
