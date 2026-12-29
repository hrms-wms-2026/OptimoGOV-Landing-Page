import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Schools & Education', href: '/schools-education.html' },
    ],
    opening: 'Spaces and events across schools.',
    title: 'School event management',
    lead: 'Manage concerts, fundraising events, parents’ meetings and other school events. Sell tickets when the event raises revenue, or offer free tickets when attendance still needs to be booked. Seats can be reserved even when admission is free.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=schools' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/school-event-management.webp',
      alt: 'School event management',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'A school concert may raise money, while a parents’ meeting may be free. Both need clear capacity, attendance and seat arrangements for families and school staff.',
      note: {
        title: 'A seat can be reserved. Even when it is free.',
        text: 'A fundraising concert may sell tickets. A parents’ meeting may issue free tickets. Both can need capacity controls and reserved seats.',
      },
      items: [
        {
          title: 'The right event format',
          text: 'Define the event, school, location, sessions and audience capacity. Concerts, fundraising events and parents’ meetings need a clear description of what families are booking.',
        },
        {
          title: 'Paid tickets or free admission',
          text: 'Sell tickets where the event raises revenue, or issue free tickets where no payment is required. A free event still needs a confirmed reservation when capacity and attendance must be controlled.',
        },
        {
          title: 'Reserved seats, including free events',
          text: 'Allow the relevant seat selection or allocation where the event requires seating. Keep seats connected to the correct session and ticket regardless of whether the booking has a price.',
        },
        {
          title: 'Confirmation and electronic fulfilment',
          text: 'Provide the relevant booking confirmation, electronic QR tickets and arrival information. Families should understand which event and session they have reserved and what is included.',
        },
        {
          title: 'Entrance and attendance',
          text: 'Give staff the relevant event and attendee information and connect ticket scanning with admission. Manage entry exceptions and retain attendance alongside paid sales and free reservations.',
        },
        {
          title: 'Changes and event review',
          text: 'Apply the school’s agreed process for changes, cancellations and applicable refunds. Distinguish ticket revenue from free attendance when reviewing the event’s bookings and outcomes.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Create the school event',
          text: 'Set the sessions, capacity, ticket options and seating arrangements for the concert, fundraiser or meeting.',
        },
        {
          title: 'Reserve or buy',
          text: 'Capture the family or attendee details, allocate seats where required and take payment only for priced tickets.',
        },
        {
          title: 'Confirm and issue',
          text: 'Provide electronic tickets and practical event information for both paid and free reservations.',
        },
        {
          title: 'Welcome and review',
          text: 'Validate admission, manage exceptions and review attendance and financial information appropriate to the event.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=schools' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is School event management in OptimoGov?',
          answer:
            'School event management is part of Schools & Education on OptimoGov. Manage concerts, fundraising events, parents’ meetings and other school events. Sell tickets when the event raises revenue, or offer free tickets when attendance still needs to be booked. Seats can be reserved even when admission is free.',
        },
        {
          question: 'What does OptimoGov manage for School event management?',
          answer:
            'Six areas: the right event format; paid tickets or free admission; reserved seats, including free events; confirmation and electronic fulfilment; entrance and attendance; changes and event review.',
        },
        {
          question: 'How does the School event management journey work?',
          answer:
            'Four steps: create the school event; reserve or buy; confirm and issue; welcome and review.',
        },
        {
          question: 'Does School event management work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('schools', '/school-events.html'),
  ],
};
