import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: '32 venues, one platform.',
    title: 'Albury City Council',
    lead: 'Sporting grounds, parks, botanic gardens, community centres and meeting rooms, booked and managed together. Here is how Albury City Council runs 32 venues from one platform.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-family-sharing-a-picnic-in-a-park.webp',
      alt: 'A family sharing a picnic in a park',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '32', label: 'venues' },
        { value: '97', label: 'facilities' },
        { value: '3', label: 'integrations delivered' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Albury City Council' },
        { title: 'Location', text: 'New South Wales' },
        {
          title: 'Venues',
          text: 'Sporting grounds, parks, botanic gardens, community centres, meeting rooms and specialised venues',
        },
        {
          title: 'Integrations',
          text: 'Civica Authority finance, Azure Active Directory, SecurePay payments',
        },
        { title: 'Hosting', text: 'Microsoft Azure, Australian data centres' },
      ],
      solutions: [
        { label: 'Seasonal Sports Allocations', href: '/seasonal-sports.html' },
        { label: 'Parks & Open Spaces', href: '/parks-open-spaces.html' },
        { label: 'Community Venues', href: '/community-venues.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Managing bookings by hand across many venues meant slow admin and inefficient operations. The council wanted simple booking for casual users, regular hirers and community groups, with efficiency and compliance for staff.',
      changes: [
        'A diary for central scheduling across venues',
        'Automated contracts, permits and documents',
        'Casual and regular booking portals',
        'Event registrations, courses and classes',
        'Phased rollout with data migration and staff training',
      ],
      results: [
        '32 venues and 97 facilities on one platform',
        'Bookings from sport to weddings in one system',
        'Reports on use, revenue and trends',
      ],
      published:
        'First published on optimogov.com on 1 October 2025. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'City of Port Phillip', href: '/story-port-phillip.html' },
        { label: 'Wyndham City Council', href: '/story-wyndham.html' },
        { label: 'Cardinia Shire Council', href: '/story-cardinia.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
