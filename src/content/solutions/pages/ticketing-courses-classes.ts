import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Ticket and register attendees.',
    title: 'Ticketing, Courses & Classes',
    lead: 'Specialist journeys for event admission and participant registration, available independently or with other services where required. Sell or reserve tickets, enrol participants and track attendance, with payments and records on the same platform as everything else.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=tickets' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/ticketing-courses-classes.webp',
      alt: 'Ticketing, Courses & Classes',
    },
  },
  sections: [
    {
      kind: 'solutions',
      title: 'Two solutions. One platform.',
      intro: 'Each one has its own customer and officer journey. Use one, or connect several.',
      demo: '/contact.html?solution=tickets',
      items: [
        {
          id: 'p-event-ticketing',
          name: 'Event ticketing',
          href: '/event-ticketing.html',
          text: 'Connect the event and session with capacity, paid or free admission, reserved seats where required, electronic QR tickets, entrance scanning and attendance. Performing arts and theatre are examples; other venues also apply.',
          image: '/assets/images/photos/event-ticketing.webp',
          points: [
            'Event, session and capacity',
            'Paid tickets and free reservations',
            'Reserved seating where required',
            'Payment and electronic delivery',
            'Scanning and entrance fulfilment',
            'Changes, reconciliation and reporting',
          ],
          action: 'Explore more Event ticketing',
        },
        {
          id: 'p-courses-classes',
          name: 'Courses and classes registration',
          href: '/courses-classes.html',
          text: 'Connect program sessions, participant prerequisites and documents, instructors, capacity, facilities, fees and attendance. Courses can use community venues, parks and open spaces, library rooms and other suitable facilities.',
          image: '/assets/images/photos/courses-and-classes-registration.webp',
          points: [
            'The program and its sessions',
            'Eligibility and prerequisites',
            'Capacity and participation',
            'Instructors, facilities and equipment',
            'Fees, communication and attendance',
          ],
          action: 'Explore more Courses and classes registration',
        },
      ],
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Ticketing, Courses & Classes in OptimoGov?',
          answer:
            'Ticketing, Courses & Classes is one of nine OptimoGov solutions. Specialist journeys for event admission and participant registration, available independently or with other services where required.',
        },
        {
          question: 'What does Ticketing, Courses & Classes include?',
          answer: 'Two parts: event ticketing; courses and classes registration.',
        },
        {
          question: 'Can each part be used on its own?',
          answer:
            'Yes. Each part has its own customer and officer journey. Use one, or connect several, with no required order.',
        },
        {
          question: 'Does Ticketing, Courses & Classes work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('tickets'),
  ],
};
