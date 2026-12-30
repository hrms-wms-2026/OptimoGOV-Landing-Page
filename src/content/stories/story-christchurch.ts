import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: '13,000+ bookings in ten weeks.',
    title: 'Christchurch City Council',
    lead: '276 locations and 1,620+ facilities across six kinds of council service, now on one platform. Here is how Christchurch City Council moved its bookings online and handled more than 13,000 bookings in its first ten weeks.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-row-of-heritage-shopfronts-against-a-blue-2.webp',
      alt: 'A row of heritage shopfronts against a blue sky',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '276', label: 'locations on one platform' },
        { value: '1,620+', label: 'facilities' },
        { value: '13,000+', label: 'bookings in the first ten weeks' },
        { value: '1,200+', label: 'self-service bookings in the first month' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Christchurch City Council' },
        { title: 'Location', text: 'New Zealand' },
        {
          title: 'Services',
          text: 'Community centres, libraries, sports parks, open spaces, recreation services, events and activities',
        },
        {
          title: 'Integrations',
          text: 'SAP finance, Microsoft Azure single sign-on, a secure payment gateway, Microsoft Outlook',
        },
        { title: 'Delivery', text: 'A phased program over 19 months' },
      ],
      solutions: [
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Library Rooms', href: '/library-rooms.html' },
        { label: 'Seasonal Sports Allocations', href: '/seasonal-sports.html' },
        { label: 'Parks & Open Spaces', href: '/parks-open-spaces.html' },
        { label: 'Council-run Events', href: '/council-events.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Bookings ran through disconnected processes across teams and systems. Staff relied on manual work for bookings, invoices and emails, had little real-time view of availability, and struggled with recurring and seasonal bookings. Residents had no self-service, and leaders had no single view of bookings, use and revenue.',
      changes: [
        'Central scheduling and resource management',
        'A WCAG-compliant public booking portal',
        'Automated invoices and payments',
        'Digital contracts and documents',
        'Workflow automation and notifications',
        'Phased delivery: design, configuration, integration, migration and testing, go-live with hypercare',
      ],
      results: [
        '13,000+ bookings in the first ten weeks',
        '5,000+ bookings with automated payments',
        "1,200+ self-service bookings in the portal's first month",
        'Automatic conflict checks ended double bookings',
        'Central reporting and audit-ready records',
      ],
      published:
        'First published on optimogov.com on 26 February 2026. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Toowoomba Regional Council', href: '/story-toowoomba.html' },
        { label: 'Rural City of Wangaratta', href: '/story-wangaratta.html' },
        { label: 'Mildura Sporting Precinct', href: '/story-mildura-sp.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
