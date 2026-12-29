import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Ticketing, Courses & Classes', href: '/ticketing-courses-classes.html' },
    ],
    opening: 'Ticket and register attendees.',
    title: 'Event ticketing',
    lead: 'Connect event ticket purchase or reservation with electronic ticket delivery, admission and attendance. Support performing arts and theatre as well as community and council events, with reserved seating where you need it.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=tickets' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/event-ticketing.webp', alt: 'Event ticketing' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Event teams need to connect what an attendee books with what the ticket allows them to attend, and give entrance teams a dependable admission record.',
      items: [
        {
          title: 'Event, session and capacity',
          text: 'Define what is being sold or reserved, on which dates and at which venue. Availability needs to reflect the relevant performance, session, capacity and seating arrangement.',
        },
        {
          title: 'Paid tickets and free reservations',
          text: 'Support the event’s admission model, including free events that still need capacity control. Keep the ticket type, attendee information and any applicable price with the reservation.',
        },
        {
          title: 'Reserved seating where required',
          text: 'Connect the selected or allocated seat to the booking and ticket. Admission availability and seat entitlement must remain aligned with the event’s configured layout.',
        },
        {
          title: 'Payment and electronic delivery',
          text: 'Connect payment where applicable, confirmation and the electronic QR-code ticket. Attendees need clear information about the event, arrival and what their ticket includes.',
        },
        {
          title: 'Scanning and entrance fulfilment',
          text: 'Validate the QR ticket against the relevant event, session and entitlement and record admission. Give operators clear outcomes and a route to resolve incorrect-session, invalid or already-presented tickets.',
        },
        {
          title: 'Changes, reconciliation and reporting',
          text: 'Connect authorised changes, cancellations and refunds with the ticket record. Review sales, reservations and attendance to understand event performance without treating free bookings as paid revenue.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Configure admission',
          text: 'Set up the event, sessions, capacity, ticket options and any reserved seating.',
        },
        {
          title: 'Book and confirm',
          text: 'Capture the attendee, apply the relevant price or free reservation and complete payment where required.',
        },
        {
          title: 'Issue and communicate',
          text: 'Deliver the electronic QR ticket and the relevant event and arrival information.',
        },
        {
          title: 'Validate and review',
          text: 'Scan at entry, manage exceptions and connect attendance with the booking and reporting record.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=tickets' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Event ticketing in OptimoGov?',
          answer:
            'Event ticketing is part of Ticketing, Courses & Classes on OptimoGov. Connect event ticket purchase or reservation with electronic ticket delivery, admission and attendance. Support performing arts and theatre as well as other venues.',
        },
        {
          question: 'What does OptimoGov manage for Event ticketing?',
          answer:
            'Six areas: event, session and capacity; paid tickets and free reservations; reserved seating where required; payment and electronic delivery; scanning and entrance fulfilment; changes, reconciliation and reporting.',
        },
        {
          question: 'How does the Event ticketing journey work?',
          answer:
            'Four steps: configure admission; book and confirm; issue and communicate; validate and review.',
        },
        {
          question: 'Does Event ticketing work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('tickets', '/event-ticketing.html'),
  ],
};
