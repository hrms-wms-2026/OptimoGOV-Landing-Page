import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Event Management', href: '/event-management.html' },
    ],
    opening: 'Run the event.',
    title: 'Third-party-run events',
    lead: 'The organiser manages and delivers the event. The council provides only the facilities and services agreed with the organiser, with applications, conditions, approvals and fees handled online and recorded in one place.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=events' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/event-management-2.webp', alt: 'Third-party-run events' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Independent organisers remain responsible for managing and delivering their event. The council needs a clear record of the facilities and services it has actually agreed to provide.',
      items: [
        {
          title: 'An organiser-led event',
          text: 'Identify the organiser, proposed activity, location, dates and responsible contacts. Venue hire does not automatically make the council the promoter, ticket seller or event operator.',
        },
        {
          title: 'Facilities, evidence and conditions',
          text: 'Capture the facilities requested and the documents and permissions relevant to the proposal. Record the agreed hire conditions and council review separately from the organiser’s wider delivery responsibilities.',
        },
        {
          title: 'Agreed service delivery',
          text: 'Make the council’s contribution explicit, including any equipment, cleaning, catering or other services. Teams need the relevant instructions, timings and agreed charges.',
        },
        {
          title: 'Optional ticketing or registration',
          text: 'The organiser may choose council-provided technology where it fits the event. Agree the service scope, operational ownership and customer journey; a technology fee or revenue share may be arranged.',
        },
        {
          title: 'A clear record through completion',
          text: 'Manage booking changes and agreed council services without implying responsibility for every part of the event. Retain the agreement, communications, outcomes and relevant financial records.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Define the request',
          text: 'Capture the event proposal, facilities and services the organiser wants from the council.',
        },
        {
          title: 'Agree responsibilities',
          text: 'Complete the relevant review and document hire conditions, service scope and charges.',
        },
        {
          title: 'Provide optional technology if selected',
          text: 'Agree ticketing or registration responsibilities and commercial terms before enabling that service.',
        },
        {
          title: 'Deliver the agreed council services',
          text: 'Coordinate the council’s obligations, record changes and complete the relevant booking and financial administration.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=events' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Third-party-run events in OptimoGov?',
          answer:
            'Third-party-run events is part of Event Management on OptimoGov. The organiser manages and delivers the event. The council provides only the facilities and services agreed with the organiser; it does not automatically take responsibility for promotion, ticket sales or registration.',
        },
        {
          question: 'What does OptimoGov manage for Third-party-run events?',
          answer:
            'Five areas: an organiser-led event; facilities, evidence and conditions; agreed service delivery; optional ticketing or registration; a clear record through completion.',
        },
        {
          question: 'How does the Third-party-run events journey work?',
          answer:
            'Four steps: define the request; agree responsibilities; provide optional technology if selected; deliver the agreed council services.',
        },
        {
          question: 'Does Third-party-run events work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('events', '/third-party-events.html'),
  ],
};
