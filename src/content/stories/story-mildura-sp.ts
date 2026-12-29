import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: 'Two operations, one platform.',
    title: 'Mildura Sporting Precinct',
    lead: "Mildura Rural City Council's venues and one of the region's busiest sporting precincts, run side by side on OptimoGov since 2021. Here is how two very different operations share one platform without getting in each other's way.",
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/an-indoor-sports-hall-with-a-basketball-hoop.webp',
      alt: 'An indoor sports hall with a basketball hoop',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '369', label: 'bookable spaces' },
        { value: '8,000+', label: 'bookings combined' },
        { value: '79%', label: 'of precinct bookings confirmed instantly' },
        { value: '~5 years', label: 'on OptimoGov' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Mildura Sporting Precinct' },
        { title: 'Location', text: 'Victoria' },
        { title: 'Live since', text: 'August 2021 (precinct) and September 2023 (council venues)' },
        { title: 'Clients', text: '2,000+ registered' },
        {
          title: 'Integrations',
          text: 'BPOINT payments, Civica Authority finance, HPCM9 records, Azure AD single sign-on',
        },
      ],
      solutions: [
        { label: 'Casual Sports & Recreation', href: '/casual-sports.html' },
        { label: 'Seasonal Sports Allocations', href: '/seasonal-sports.html' },
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Parks & Open Spaces', href: '/parks-open-spaces.html' },
        { label: 'Council-run Events', href: '/council-events.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Mildura runs two very different operations: a council portfolio of 43 venues, from parks and halls to heritage homesteads, and a high-volume sports precinct. Each has its own teams, workflows, customers and pricing.',
      changes: [
        'Council: 43 venues, 181 spaces, five business areas and 900+ clients',
        'Precinct: 188 spaces across courts, ovals, function rooms and squash courts',
        '46 sport and activity booking types at the precinct',
        'One shared platform underneath both',
      ],
      results: [
        '8,000+ bookings across both operations',
        '79% of precinct bookings confirmed instantly',
        '6,200+ precinct bookings since August 2021',
        '2,000+ council bookings since September 2023',
      ],
      published:
        'First published on optimogov.com on 21 May 2026. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Mildura Rural City Council', href: '/story-mildura-rcc.html' },
        { label: 'Albury City Council', href: '/story-albury.html' },
        { label: 'City of Port Phillip', href: '/story-port-phillip.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
