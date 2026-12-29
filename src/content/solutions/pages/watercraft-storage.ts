import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Watercraft & storage',
    lead: 'Manage watercraft storage and docking applications, allocations and ongoing administration. Applicants apply online, your team allocates spaces and manages waitlists, and renewals and fees run automatically.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/venue-space-management-4.webp',
      alt: 'Watercraft & storage',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Storage and docking services need to match the craft to a suitable space and keep the permit, customer and ongoing occupation arrangements connected.',
      items: [
        {
          title: 'Craft and location requirements',
          text: 'Capture the relevant craft type, identifying details and dimensions, together with the preferred storage or docking location. Suitability depends on the spaces and conditions managed by the authority.',
        },
        {
          title: 'Applications and allocation',
          text: 'Collect customer information and required documents before allocation. Where availability is limited, the authority needs a clear way to administer demand and communicate the outcome of a request.',
        },
        {
          title: 'Fees, documents and occupation',
          text: 'Connect the approved bay or space, occupation period, applicable charges and permit conditions. Keep the customer’s payment and required documents with the allocation.',
        },
        {
          title: 'Renewals, changes and communication',
          text: 'Customers and officers need clear information about expiry, renewal, changed craft details and relinquished spaces. Relevant reminders and communications should refer to the current allocation.',
        },
        {
          title: 'Access and site issues',
          text: 'Record agreed access instructions and route relevant site or maintenance issues to the responsible team. Any physical access-control interface is agreed for the deployment.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Apply for a suitable location',
          text: 'Capture the customer, craft, requested period and supporting documents.',
        },
        {
          title: 'Review and offer',
          text: 'Assess eligibility and available space and communicate the allocation decision or relevant next steps.',
        },
        {
          title: 'Confirm the occupation',
          text: 'Agree conditions and charges and issue the relevant confirmation or permit documentation.',
        },
        {
          title: 'Maintain the record',
          text: 'Manage renewals, payment communications, changes and relinquishment against the customer and allocated space.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Watercraft & storage in OptimoGov?',
          answer:
            'Watercraft & storage is part of Venue & Space Management on OptimoGov. Manage watercraft storage and docking applications, allocations and ongoing administration.',
        },
        {
          question: 'What does OptimoGov manage for Watercraft & storage?',
          answer:
            'Five areas: craft and location requirements; applications and allocation; fees, documents and occupation; renewals, changes and communication; access and site issues.',
        },
        {
          question: 'How does the Watercraft & storage journey work?',
          answer:
            'Four steps: apply for a suitable location; review and offer; confirm the occupation; maintain the record.',
        },
        {
          question: 'Does Watercraft & storage work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/watercraft-storage.html'),
  ],
};
