import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Council stories', href: '/resources.html#stories' }],
    opening: 'One platform for every centre.',
    title: 'Wyndham City Council',
    lead: 'Online forms, paper forms and basic diaries replaced by one booking platform, serving 280,000+ residents. Here is how Wyndham City Council brought every centre onto one system.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/a-swimmer-in-a-pool.webp', alt: 'A swimmer in a pool' },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '280,000+', label: 'residents served' },
        { value: '5', label: 'business units in scope' },
        { value: '3 years', label: 'partnership, from September 2023' },
      ],
    },
    {
      kind: 'at-a-glance',
      title: 'At a glance',
      facts: [
        { title: 'Council', text: 'Wyndham City Council' },
        { title: 'Location', text: 'Victoria' },
        { title: 'Partnership', text: 'Three years, from September 2023' },
        { title: 'Rollout', text: 'One business unit first, four more in phase two' },
        {
          title: 'Integrations',
          text: 'Oracle ERP, BPOINT, BPAY, Azure ADFS single sign-on, Office 365 email, SMS',
        },
      ],
      solutions: [
        { label: 'Community Venues', href: '/community-venues.html' },
        { label: 'Courses and Classes', href: '/courses-classes.html' },
      ],
    },
    {
      kind: 'story',
      title: 'The story',
      challenge:
        'Business units used online forms, paper forms or basic diaries. Bookings were not connected to the Oracle ERP finance system, and processes and communication differed between units.',
      changes: [
        'Diary, booking manager and task manager',
        'Casual and regular portals with secure online payments',
        'The internal room booking and catering portal replaced',
        'All community centres and halls on OptimoGov',
      ],
      results: [
        'One system across business units',
        'Simpler workflows for staff',
        'Easier booking and payment for residents',
      ],
      published:
        'First published on optimogov.com on 9 September 2024. Figures are as reported at the time.',
    },
    {
      kind: 'related',
      title: 'More council stories',
      links: [
        { label: 'Cardinia Shire Council', href: '/story-cardinia.html' },
        { label: 'Christchurch City Council', href: '/story-christchurch.html' },
        { label: 'Toowoomba Regional Council', href: '/story-toowoomba.html' },
        { label: 'All council stories', href: '/resources.html#stories' },
      ],
    },
  ],
};
