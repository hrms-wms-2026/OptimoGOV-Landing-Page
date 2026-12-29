import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: 'On OptimoGov since 2020.',
    title: 'City of Port Phillip',
    lead: 'Community venues, town halls, the Esplanade Market, outdoor events and sport, on one platform. Here is how the City of Port Phillip has run its bookings on OptimoGov since 2020.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-heritage-theatre-building-lined-with-palm.webp',
      alt: 'A heritage theatre building lined with palm trees',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '2020', label: 'live since' },
        { value: '4', label: 'business areas' },
        { value: '103,550', label: 'residents served' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'City of Port Phillip' },
        { title: 'Location', text: 'Victoria' },
        {
          title: 'Business areas',
          text: 'Community venues and town hall, the Esplanade Market, outdoor events, sport and recreation',
        },
        { title: 'Integrations', text: 'TechnologyOne, Azure AD, ECM, email, BPAY, BPOINT' },
      ],
      solutions: [
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Iconic Venues', href: '/iconic-venues.html' },
        { label: 'Council-run Events', href: '/council-events.html' },
        { label: 'Casual Sports & Recreation', href: '/casual-sports.html' },
        { label: 'Courses and Classes', href: '/courses-classes.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Several legacy booking systems across business units, with limited calendar features and no public web booking.',
      changes: [
        'Booking calendar, booking manager, document generator and task manager',
        'Casual and regular public booking portals',
        'Event registrations, courses and classes',
        'Function sheets and waitlists',
      ],
      results: [
        'Spreadsheets and inconsistent tools replaced',
        'Booking officers find it easy to use',
        'Logged issues handled within service levels',
      ],
      published:
        'First published on optimogov.com on 18 July 2024. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Wyndham City Council', href: '/story-wyndham.html' },
        { label: 'Cardinia Shire Council', href: '/story-cardinia.html' },
        { label: 'Christchurch City Council', href: '/story-christchurch.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
