import type { PageContent } from '../page-content.types';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Resources', href: '/resources.html' }],
    opening: 'Simple to buy.',
    title: 'How to buy',
    lead: 'Everything your evaluation panel needs, from the first call to go-live, with pricing and terms in writing. We fit your procurement process, whether that is a tender, a quote or a demo first, and give you the security, references and implementation plan to compare us fairly.',
    actions: [
      { label: 'Request a pricing quote', href: '/contact.html?topic=pricing#enquire' },
      { label: 'Book a demo', href: '/contact.html' },
    ],
    image: {
      src: '/assets/images/photos/a-team-meeting-around-a-whiteboard-in-a.webp',
      alt: 'A team meeting around a whiteboard in a bright office',
    },
  },
  sections: [
    {
      kind: 'figures',
      items: [
        { value: 'Next day', label: 'reply to every enquiry, on business days' },
        { value: '100%', label: 'go-live record' },
        { value: 'Fixed', label: 'price implementation' },
        { value: '60+', label: 'local governments' },
      ],
    },
    {
      kind: 'rows',
      title: 'Ways to buy',
      intro: 'We work with the procurement route your council uses.',
      items: [
        {
          title: 'Request for tender (RFT)',
          text: 'A full response, with a compliance matrix and references',
        },
        {
          title: 'Request for quote or direct quote',
          text: 'A written quote for purchases under your threshold',
        },
        {
          title: 'Expression of interest or market scan',
          text: 'A capability statement and a working demo',
        },
        {
          title: 'Procurement panels',
          text: 'Ask us which panels OptimoGov is listed on in your region',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'From first call to go-live',
      items: [
        {
          title: 'Talk to us',
          text: 'We reply within one business day and confirm what you need.',
        },
        { title: 'See it working', text: 'A demo set up with your own venues and fees.' },
        {
          title: 'Get it in writing',
          text: 'A written quote, answers for your IT and legal reviewers, and references.',
        },
        { title: 'Implement', text: 'A fixed-price implementation, paced to your team.' },
        { title: 'Go live', text: 'Launch with 24/7 support from day one.' },
      ],
      action: { label: 'Book a demo', href: '/contact.html' },
    },
    {
      kind: 'tiles',
      title: 'What your panel receives',
      intro: 'Clear answers, ready for evaluation.',
      items: [
        {
          icon: 'guide',
          title: 'Pricing in writing',
          text: 'An annual subscription and a fixed-price implementation, set out in a written quote.',
        },
        {
          icon: 'flag',
          title: 'Security information',
          text: 'Certificates, audit reports and security answers, under NDA where needed.',
        },
        {
          icon: 'path',
          title: 'Council references',
          text: 'Calls with councils already running OptimoGov.',
        },
      ],
    },
    {
      kind: 'questions',
      items: [
        {
          question: 'How is OptimoGov priced?',
          answer:
            'An annual subscription plus a fixed-price implementation. We send a written quote for your council.',
        },
        {
          question: 'Can we buy without a full tender?',
          answer:
            'Often, yes, through a direct quote under your threshold or a procurement panel. Ask us which routes apply to your council.',
        },
        {
          question: 'Do you respond to tenders?',
          answer:
            'Yes. We respond to RFTs, RFQs and expressions of interest, with a compliance matrix, references and a working demo.',
        },
        {
          question: 'Can we speak to councils using OptimoGov?',
          answer: 'Yes. We arrange reference calls with councils like yours.',
        },
        {
          question: 'How long until we go live?',
          answer:
            'It depends on scope, integrations and your team. North Sydney Council went live in eight weeks, against a typical 20-week baseline.',
        },
      ],
    },
    {
      kind: 'related',
      title: 'Explore more',
      links: [
        { label: 'Council stories', href: '/resources.html#stories' },
        { label: 'Implementation', href: '/implementation.html' },
        { label: 'Security & compliance', href: '/security.html' },
        { label: 'Integrations', href: '/integrations.html' },
      ],
    },
  ],
};
