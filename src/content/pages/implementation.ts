import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Why OptimoGov', href: '/why.html' }],
    opening: 'Live in weeks.',
    title: 'Implementation',
    lead: 'Experienced people, a repeatable method and AI-assisted work make recent implementations 60% faster. We agree scope, integrations and data migration up front, configure and test with you, then train your team and go live at a pace that suits your council. Every OptimoGov implementation has gone live.',
    actions: [
      { label: 'Book a demo', href: '/contact.html' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/a-project-team-planning-together-in-a-bright.webp',
      alt: 'A project team planning together in a bright office',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: '60%', label: 'faster recent implementations' },
        { value: '8 weeks', label: 'to go live at North Sydney Council' },
        { value: '100%', label: 'go-live record' },
        { value: '60+', label: 'local governments on OptimoGov' },
      ],
    },
    {
      kind: 'timescale',
      title: 'Faster to go live',
      intro: 'North Sydney Council went live in eight weeks, against a typical 20-week baseline.',
    },
    {
      kind: 'tiles',
      id: 'stages',
      title: 'How we deliver',
      intro: 'Six stages, planned with your team from the first meeting.',
      items: [
        {
          icon: 'calendar',
          title: 'Plan',
          text: 'Agree scope, dependencies, integrations, data migration and who does what.',
        },
        {
          icon: 'settings',
          title: 'Configure',
          text: 'Set up venues, fees, booking rules, forms and approvals, with expert review.',
        },
        {
          icon: 'transfer',
          title: 'Migrate',
          text: 'Move customers, future bookings and key records across from your current system.',
        },
        {
          icon: 'link',
          title: 'Integrate',
          text: 'Connect and test finance, payments, CRM, records and single sign-on.',
        },
        {
          icon: 'training',
          title: 'Train',
          text: 'Hands-on training for your officers before go-live.',
        },
        {
          icon: 'launch',
          title: 'Go live',
          text: 'Launch at a pace matched to your council, with our team alongside you.',
        },
      ],
    },
    {
      kind: 'tiles',
      title: 'Delivered your way',
      intro: 'Your council chooses the pace and the approach.',
      items: [
        {
          icon: 'flag',
          title: 'Start where it matters',
          text: 'Go live with the services you need first, and add more when you are ready.',
        },
        {
          icon: 'path',
          title: 'Choose how integrations are built',
          text: 'Managed delivery, engineering-supported extensions or client-led development.',
        },
        {
          icon: 'clock',
          title: 'Paced to your team',
          text: "Readiness, training and go-live are matched to your council's resources.",
        },
      ],
    },
    {
      kind: 'checklist',
      title: 'What we need from your team',
      intro: 'A few things from your side keep the project on time.',
      items: [
        'A project lead with time set aside each week',
        'Your venue list, fees and booking rules',
        'A contact in finance for payments and receipting',
        'Officers available for training before go-live',
      ],
    },
    {
      kind: 'questions',
      items: [
        {
          question: 'How long does implementation take?',
          answer:
            "It depends on scope, integrations and your team's capacity. North Sydney Council went live in eight weeks, against a typical 20-week baseline.",
        },
        {
          question: 'Can we go live in stages?',
          answer:
            'Yes. Start with the services you need first and add more when you are ready. Each new service reuses the records, payments and integrations already in place.',
        },
        {
          question: 'Do you migrate our existing data?',
          answer:
            'Yes. Data migration is agreed in the plan, including customers, future bookings and key records.',
        },
        {
          question: 'Who builds the integrations?',
          answer:
            'You choose: managed delivery by our team, engineering-supported extensions, or client-led development using our APIs.',
        },
        {
          question: 'How are our staff trained?',
          answer:
            'Officers get hands-on training before go-live, and new staff can be trained as you add services.',
        },
        {
          question: 'What happens after go-live?',
          answer:
            'Your council moves to 24/7 support, with service levels and escalation routes agreed with you.',
        },
      ],
    },
    {
      kind: 'related',
      title: 'More from Why OptimoGov',
      links: [
        { label: 'Why OptimoGov', href: '/why.html' },
        { label: 'Security & compliance', href: '/security.html' },
        { label: 'Support', href: '/support.html' },
      ],
    },
  ],
};
