import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Company', href: '/company.html' }],
    opening: 'Work with us.',
    title: 'Partners & ambassadors',
    lead: 'Help connect the right councils with OptimoGov. We welcome relevant introductions, delivery partnerships and discovery conversations with people who know local government and want councils to get a better booking experience.',
    actions: [
      { label: 'Talk to us about partnering', href: '/contact.html?topic=partnering#enquire' },
      { label: 'About us', href: '/company.html' },
    ],
    image: {
      src: '/assets/images/photos/two-people-shaking-hands.jpg',
      alt: 'Two people shaking hands',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'Two ways to partner',
      intro: 'Introduce the councils you know, or bring your delivery and technology expertise.',
      items: [
        {
          title: 'Ambassadors',
          text: 'Ambassadors are trusted referral partners. They introduce and vouch for OptimoGov with the councils they know, and the OptimoGov team takes it from there. Scope and commercial terms are agreed up front.',
        },
        {
          title: 'Delivery and technology partners',
          text: 'Bring delivery, technology or regional expertise to OptimoGov projects. Talk to us about the capabilities, integrations and regional delivery experience you offer.',
        },
      ],
    },
    {
      kind: 'checklist',
      title: 'Who makes a great ambassador',
      intro: 'The best introductions come from people councils already know and trust.',
      items: [
        'Genuine, active relationships with local government decision-makers',
        'Experience in or around local government',
        'Good standing in the local government community',
        'Free to make introductions in your role',
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        { title: 'Talk to us', text: 'Tell us about your network or the expertise you bring.' },
        { title: 'Agree scope and terms', text: 'Scope and commercial terms are agreed up front.' },
        {
          title: 'Make the introduction',
          text: 'Introduce the council, or join the first conversation.',
        },
        {
          title: 'We take it from there',
          text: 'The OptimoGov team owns qualification, proposals, implementation and support.',
        },
      ],
      action: {
        label: 'Talk to us about partnering',
        href: '/contact.html?topic=partnering#enquire',
      },
    },
    {
      kind: 'questions',
      items: [
        {
          question: 'Do ambassadors resell OptimoGov?',
          answer:
            'Ambassadors are referral partners. They introduce and vouch for OptimoGov, and the OptimoGov team handles qualification, proposals, implementation and support.',
        },
        {
          question: 'How are terms agreed?',
          answer:
            'Scope and commercial terms are agreed with each partner up front, before any introduction is made.',
        },
        {
          question: 'Can technology and delivery companies partner with OptimoGov?',
          answer:
            'Yes. Talk to us about the capabilities, integrations and regional delivery expertise you bring.',
        },
        {
          question: 'How do I start?',
          answer:
            'Send us a partnering enquiry. A member of our team will reply within one business day.',
        },
      ],
    },
    {
      kind: 'related',
      title: 'More from Company',
      links: [
        { label: 'About us', href: '/company.html' },
        { label: 'Investor enquiries', href: '/investor-enquiries.html' },
        { label: 'Contact', href: '/contact.html' },
      ],
    },
  ],
};
