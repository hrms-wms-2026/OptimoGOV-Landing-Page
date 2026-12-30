import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Event Management', href: '/event-management.html' },
    ],
    opening: 'Run the event.',
    title: 'Council-run events',
    lead: 'Plan and deliver council events with the operational information, resources and service requirements connected. Festivals, civic celebrations and community days are planned in one place, so every team knows what is needed and when.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=events' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/council-run-events.webp', alt: 'Council-run events' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Council event teams need to bring the program, sites, people, suppliers and attendee journey together while retaining clear responsibility for delivery.',
      items: [
        {
          title: 'Program, sites and sessions',
          text: 'Define the event format, locations, dates and capacity. Festivals, civic celebrations, exhibitions and community programs can have different operational needs across one or several spaces.',
        },
        {
          title: 'Approvals and preparation',
          text: 'Collect the relevant plans and documents and record the required decisions, tasks and deadlines. Officers need to understand dependencies before committing facilities and services.',
        },
        {
          title: 'Resources and delivery teams',
          text: 'Connect spaces, equipment, staffing and agreed supplier services with the program. Keep the operational instructions and responsible contacts available to the people delivering the event.',
        },
        {
          title: 'The attendee journey',
          text: 'Choose the admission or registration model appropriate to the event. Paid tickets, free reservations and participant enrolment are different journeys; use the relevant solution when it is needed.',
        },
        {
          title: 'Changes and event review',
          text: 'Keep teams informed when the program changes and retain decisions and confirmed instructions. Review the relevant bookings, attendance, service delivery and financial information after the event.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Plan the event',
          text: 'Set the program, locations, delivery responsibilities and required customer journey.',
        },
        {
          title: 'Coordinate readiness',
          text: 'Gather documents and decisions and agree resources, services and operational tasks.',
        },
        {
          title: 'Publish and deliver',
          text: 'Open ticketing or registration where required and give teams current event and attendee information.',
        },
        {
          title: 'Close and learn',
          text: 'Reconcile the relevant records and use event outcomes to inform future programs.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=events' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Council-run events in OptimoGov?',
          answer:
            'Council-run events is part of Event Management on OptimoGov. Plan and deliver council events with the operational information, resources and service requirements connected. Examples include festivals, civic celebrations, exhibitions and community programs.',
        },
        {
          question: 'What does OptimoGov manage for Council-run events?',
          answer:
            'Five areas: program, sites and sessions; approvals and preparation; resources and delivery teams; the attendee journey; changes and event review.',
        },
        {
          question: 'How does the Council-run events journey work?',
          answer:
            'Four steps: plan the event; coordinate readiness; publish and deliver; close and learn.',
        },
        {
          question: 'Does Council-run events work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('events', '/council-events.html'),
  ],
};
