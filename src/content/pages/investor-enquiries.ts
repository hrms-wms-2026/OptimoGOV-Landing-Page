import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Company', href: '/company.html' }],
    opening: 'Grow with us.',
    title: 'Investor enquiries',
    lead: 'Talk to us about the next phase of international growth and delivery capacity. OptimoGov has invested in engineering strength, specialist solutions and one integrated platform.',
    actions: [
      { label: 'Make an investor enquiry', href: '/contact.html?topic=investor#enquire' },
      { label: 'About us', href: '/company.html' },
    ],
    image: {
      src: '/assets/images/photos/a-team-meeting-around-a-table.webp',
      alt: 'A team meeting around a table',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '60+', label: 'local governments' },
        { value: '2004', label: 'core team working together since' },
        { value: '100%', label: 'go-live record' },
        { value: '900+', label: 'open APIs for developers' },
      ],
      roomy: true,
    },
    {
      kind: 'cards',
      title: 'The opportunity',
      intro: 'One proven platform, ready for wider adoption.',
      items: [
        {
          title: 'The platform',
          text: 'Specialist solutions for government services, on one integrated platform.',
        },
        {
          title: 'The opportunity',
          text: 'Wider adoption, repeatable delivery and international commercial expansion.',
        },
        {
          title: 'The next step',
          text: 'Contact the team to discuss the right information and confidentiality arrangements.',
        },
      ],
      columns: 3,
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Make an enquiry',
          text: 'Tell us who you are and what you would like to discuss.',
        },
        {
          title: 'Agree confidentiality',
          text: 'We agree the right confidentiality arrangements with you.',
        },
        {
          title: 'Discuss the detail',
          text: 'Talk through the information you need with our team.',
        },
      ],
      action: { label: 'Make an investor enquiry', href: '/contact.html?topic=investor#enquire' },
    },
    {
      kind: 'questions',
      items: [
        {
          question: 'What does OptimoGov do?',
          answer:
            'OptimoGov is one platform for council bookings, events and services. More than 60 local governments run on it, and the team has built for councils since 2004.',
        },
        {
          question: 'Is information shared confidentially?',
          answer: 'Yes. Information is shared under confidentiality arrangements agreed with you.',
        },
        {
          question: 'How do I get in touch?',
          answer:
            'Send an investor enquiry. A member of our team will reply within one business day.',
        },
      ],
    },
    {
      kind: 'related',
      title: 'More from Company',
      links: [
        { label: 'About us', href: '/company.html' },
        { label: 'Partners & ambassadors', href: '/partners-ambassadors.html' },
        { label: 'Contact', href: '/contact.html' },
      ],
    },
  ],
};
