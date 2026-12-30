import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Why OptimoGov', href: '/why.html' }],
    opening: 'Always on.',
    title: 'Support',
    lead: 'We support councils 24/7, with service levels and escalation routes agreed with each council. Your team gets real people who know local government, clear logging and severity levels, and user guides and a knowledge bank for the everyday questions.',
    actions: [
      { label: 'Book a demo', href: '/contact.html' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-smiling-support-specialist-wearing-a.webp',
      alt: 'A smiling support specialist wearing a headset at her desk',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '24/7', label: 'support, every day of the year' },
        { value: '99.9%', label: 'availability, contracted' },
        { value: '1 hour', label: 'recovery time objective' },
        { value: '4', label: 'clear severity levels' },
      ],
    },
    {
      kind: 'tiles',
      title: "What's included",
      intro: 'Everything your team needs to keep services running.',
      items: [
        {
          icon: 'clock',
          title: '24/7 help',
          text: 'Help whenever your team needs it, matched to your service agreement.',
        },
        {
          icon: 'flag',
          title: 'Clear severity levels',
          text: 'Every request is logged and prioritised, so urgent issues come first.',
        },
        {
          icon: 'path',
          title: 'Escalation that works',
          text: 'Issues go straight to the team responsible, with clear escalation routes.',
        },
        {
          icon: 'guide',
          title: 'Guides and a knowledge bank',
          text: 'User guides and answers your officers can find on their own.',
        },
        {
          icon: 'training',
          title: 'Training as you grow',
          text: 'Training for new staff, and refreshers when you add services.',
        },
        {
          icon: 'upgrade',
          title: 'Planned upgrades',
          text: 'Upgrades follow a set process, planned with your team.',
        },
      ],
    },
    {
      kind: 'rows',
      title: 'Clear priorities for every request',
      intro:
        'Every request is logged against a severity level, so the most urgent issues are handled first.',
      items: [
        { title: 'Critical', colour: '#D64545', text: 'Residents cannot book or pay' },
        { title: 'High', colour: '#F08A24', text: 'A key workflow is not working for staff' },
        { title: 'Medium', colour: '#FDD800', text: 'A feature works with a workaround' },
        { title: 'Low', colour: '#9AA3AD', text: 'A question or a small change' },
      ],
      note: 'Response and update times are set out in your service agreement.',
    },
    {
      kind: 'steps',
      title: 'How a request is handled',
      items: [
        { title: 'Log it', text: 'Your team logs the request with our support team.' },
        { title: 'Set the priority', text: 'We confirm the severity level with you.' },
        { title: 'Route it', text: 'The request goes to the team responsible.' },
        { title: 'Resolve and update', text: 'We keep you updated until it is resolved.' },
      ],
      action: { label: 'Get support as a customer', href: '/contact.html?topic=support#enquire' },
    },
    {
      kind: 'questions',
      items: [
        {
          question: 'When is support available?',
          answer: 'We support councils 24/7, every day of the year.',
        },
        {
          question: 'How do we log a request?',
          answer:
            'Your team logs requests with our support team. Each one is given a severity level and routed to the team responsible.',
        },
        {
          question: 'What response times apply?',
          answer:
            'Response and update times for each severity level are set out in your service agreement.',
        },
        {
          question: 'What availability do you commit to?',
          answer:
            '99.9% availability, written into the contract, with a 1-hour recovery time objective.',
        },
        {
          question: 'Do you train new staff?',
          answer: 'Yes. We train new staff, and run refreshers when you add services.',
        },
        {
          question: 'How are upgrades handled?',
          answer: 'Upgrades follow a set process, planned with your team.',
        },
      ],
    },
    {
      kind: 'related',
      title: 'More from Why OptimoGov',
      links: [
        { label: 'Why OptimoGov', href: '/why.html' },
        { label: 'Implementation', href: '/implementation.html' },
        { label: 'Security & compliance', href: '/security.html' },
      ],
    },
  ],
};
