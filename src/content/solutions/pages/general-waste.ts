import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Waste Management', href: '/waste-management.html' },
    ],
    opening: 'Collections made simple.',
    title: 'General waste collection (bin collection)',
    lead: "Connect customer service information with general waste collection operations, configured to the authority's service model and existing systems. Bin requests, repairs and changes are logged once and tracked to completion.",
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=waste' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/general-waste-collection-bin-collection.webp',
      alt: 'General waste collection (bin collection)',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'General waste administration needs to connect the property, service arrangement and customer request with the team or contractor responsible for the outcome.',
      items: [
        {
          title: 'Property and service information',
          text: 'Keep the relevant address, customer and service details together. The authority needs to identify which collection arrangement applies before it can respond to a request.',
        },
        {
          title: 'A clear request type',
          text: 'Capture the reason for contact and the information needed to assess it. Depending on scope, this may concern a collection query, missed service, a changed requirement or a bin-related service request.',
        },
        {
          title: 'Ownership and operational handover',
          text: 'Route the request to the responsible team with a clear status and supporting information. Agree how relevant work and outcomes are exchanged with contractors or existing waste systems.',
        },
        {
          title: 'Customer updates and resolution',
          text: 'Keep the resident informed about the agreed next step. Record the response and outcome against the property and customer so subsequent enquiries can use the existing service history.',
        },
        {
          title: 'Service visibility',
          text: 'Give authorised officers a view of open requests and completed work. Reporting needs to reflect the service types and outcomes agreed for the authority rather than assume a universal fleet-management model.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Identify the service',
          text: 'Capture the property, customer and request type and verify the relevant service arrangement.',
        },
        {
          title: 'Assess and assign',
          text: 'Collect the necessary supporting information and route the request to the responsible team.',
        },
        {
          title: 'Coordinate the response',
          text: 'Communicate the agreed action and exchange relevant information with the operational system or contractor where in scope.',
        },
        {
          title: 'Resolve and retain',
          text: 'Record the outcome, update the customer and retain the request and service history.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=waste' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is General waste collection (bin collection) in OptimoGov?',
          answer:
            'General waste collection (bin collection) is part of Waste Management on OptimoGov. Connect customer service information with general waste collection operations, configured to the authority’s service model and existing systems.',
        },
        {
          question: 'What does OptimoGov manage for General waste collection (bin collection)?',
          answer:
            'Five areas: property and service information; a clear request type; ownership and operational handover; customer updates and resolution; service visibility.',
        },
        {
          question: 'How does the General waste collection (bin collection) journey work?',
          answer:
            'Four steps: identify the service; assess and assign; coordinate the response; resolve and retain.',
        },
        {
          question:
            'Does General waste collection (bin collection) work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('waste', '/general-waste.html'),
  ],
};
