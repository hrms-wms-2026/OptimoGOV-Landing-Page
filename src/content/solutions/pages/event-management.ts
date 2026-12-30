import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Run the event.',
    title: 'Event Management',
    lead: 'Manage council-delivered events and support independent organisers on agreed terms. Plan the site, the resources and the approvals in one place, keep every team on the same page, and connect venue hire, ticketing and registration when an event needs them.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=events' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/event-management.webp', alt: 'Event Management' },
  },
  sections: [
    {
      kind: 'solutions',
      title: 'Two solutions. One platform.',
      intro: 'Each one has its own customer and officer journey. Use one, or connect several.',
      note: {
        title: 'Optional, by agreement with the organiser',
        text: 'Your council may provide ticketing or registration technology for a third-party event where appropriate, and a technology fee or revenue share may be agreed.',
      },
      demo: '/contact.html?solution=events',
      items: [
        {
          id: 'p-council-events',
          name: 'Council-run events',
          href: '/council-events.html',
          text: 'The council owns the delivery: program and sites, operational tasks, documents, resources and services, with the relevant admission or registration journey where required.',
          image: '/assets/images/photos/council-run-events.webp',
          points: [
            'Program, sites and sessions',
            'Approvals and preparation',
            'Resources and delivery teams',
            'The attendee journey',
            'Changes and event review',
          ],
          action: 'Explore more Council-run events',
        },
        {
          id: 'p-third-party-events',
          name: 'Third-party-run events',
          href: '/third-party-events.html',
          text: 'The organiser delivers the event. Record the council’s agreed facilities, conditions and services; ticketing or registration technology and any technology fee or revenue share remain optional by agreement.',
          image: '/assets/images/photos/event-management-2.webp',
          points: [
            'An organiser-led event',
            'Facilities, evidence and conditions',
            'Agreed service delivery',
            'Optional ticketing or registration',
            'A clear record through completion',
          ],
          action: 'Explore more Third-party-run events',
        },
      ],
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Event Management in OptimoGov?',
          answer:
            'Event Management is one of nine OptimoGov solutions. Manage council-delivered events and support independent organisers on agreed terms. Venue hire, ticketing and registration remain distinct services.',
        },
        {
          question: 'What does Event Management include?',
          answer: 'Two parts: council-run events; third-party-run events.',
        },
        {
          question: 'Can each part be used on its own?',
          answer:
            'Yes. Each part has its own customer and officer journey. Use one, or connect several, with no required order.',
        },
        {
          question: 'Does Event Management work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('events'),
  ],
};
