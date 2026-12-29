import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: 'Same-day confirmations.',
    title: 'Cardinia Shire Council',
    lead: 'Five business areas, 100+ venues and 300+ facilities moved from spreadsheets, phone calls and email onto one platform. Here is how Cardinia Shire Council made booking simpler for residents and gave its teams one place to manage every venue.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-theatre-with-rows-of-red-seats-facing-the-2.webp',
      alt: 'A theatre with rows of red seats facing the stage',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '100+', label: 'venues, with 300+ facilities' },
        { value: 'Same day', label: 'confirmations, down from 23 days' },
        { value: '36.9%', label: 'of bookings made online by February 2026' },
        { value: '7', label: 'enterprise integrations' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Cardinia Shire Council' },
        { title: 'Location', text: 'Victoria' },
        { title: 'Population', text: '132,000+ residents' },
        { title: 'Live since', text: 'October 2025' },
        { title: 'Implementation', text: '5 to 6 months' },
        {
          title: 'Integrations',
          text: 'BPAY, SecurePay, TechnologyOne, Azure AD single sign-on, Microsoft 365, CashLink, SharePoint',
        },
      ],
      solutions: [
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Seasonal Sports Allocations', href: '/seasonal-sports.html' },
        { label: 'Parks & Open Spaces', href: '/parks-open-spaces.html' },
        { label: 'Courses and Classes', href: '/courses-classes.html' },
        { label: 'Internal Bookings', href: '/internal-bookings.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        "Each of Cardinia's five business areas managed bookings on its own, through spreadsheets, phone calls and email. There was no single view of availability, no self-service for the community, and confirmations took 23 days on average. The council needed one platform, live before peak booking season.",
      changes: [
        '100+ venues across six venue categories, from reserves to a performing arts centre',
        '1,300+ configurable items and 3,100+ price records',
        '19 booking categories, from kindergarten sessions to major events',
        'Seven enterprise integrations, from payments to SharePoint',
        '80+ staff trained on role-specific workflows',
        'An online portal for booking requests, open 24/7',
      ],
      results: [
        'Median confirmation time down from 23 days to same day',
        'Online bookings up from 0.6% at go-live to 36.9% in four months',
        '1,000 bookings within 55 days of go-live',
        '800+ client records in one database',
        '55 to 73 hours of staff time moved from admin to service',
      ],
      published:
        'First published on optimogov.com on 2 April 2026. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Christchurch City Council', href: '/story-christchurch.html' },
        { label: 'Toowoomba Regional Council', href: '/story-toowoomba.html' },
        { label: 'Rural City of Wangaratta', href: '/story-wangaratta.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
