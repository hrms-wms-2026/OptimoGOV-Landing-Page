import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: 'From manual to online.',
    title: 'Mildura Rural City Council',
    lead: 'The original Mildura rollout: venue bookings moved from a largely manual process to online venue management. Here is what changed for the council team and for the community groups who book with them.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-community-football-team-training-on-a-2.webp',
      alt: 'A community football team training on a sports ground',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '43', label: 'venues managed online' },
        { value: '181', label: 'bookable spaces' },
        { value: '2,000+', label: 'bookings since September 2023' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Mildura Rural City Council' },
        { title: 'Location', text: 'Victoria' },
        { title: 'Population', text: 'About 55,000' },
        {
          title: 'Venues',
          text: 'Community venues, recreation centres, event spaces, parks, courts, sports grounds and the sporting precinct',
        },
        {
          title: 'Integrations',
          text: 'BPOINT payments, Civica Authority finance, HPCM9 records, Azure AD single sign-on',
        },
      ],
      solutions: [
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Parks & Open Spaces', href: '/parks-open-spaces.html' },
        { label: 'Casual Sports & Recreation', href: '/casual-sports.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Bookings were largely manual. Residents could not browse or book online, staff spent hours on admin, nobody had real-time availability, and clubs, schools and regular hirers struggled with bulk bookings.',
      changes: [
        'A diary and booking manager for staff',
        'Casual and regular booking portals for the public',
        'Online payments through BPOINT',
        'Finance, records and single sign-on connected',
      ],
      results: [
        'Residents and regular hirers book online',
        'Real-time availability for staff',
        'The foundation for the precinct and council venues today',
      ],
      published:
        'First published on optimogov.com on 28 June 2024. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Albury City Council', href: '/story-albury.html' },
        { label: 'City of Port Phillip', href: '/story-port-phillip.html' },
        { label: 'Wyndham City Council', href: '/story-wyndham.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
