import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Iconic Venues', href: '/iconic-venues.html' },
    ],
    opening: 'Your flagship places, fully run.',
    title: 'Ticketing',
    lead: 'Manage admission from online sale or reservation through electronic delivery and entry. Configure reserved seating and membership where relevant.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=iconic' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/ticketing.jpg', alt: 'Ticketing' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'A landmark venue needs a dependable admission journey across its opening program, with the right capacity, ticket entitlement and entrance information.',
      items: [
        {
          title: 'Admission products and sessions',
          text: 'Define the relevant visit, event or session, capacity and admission options. Customers need to understand exactly what the ticket admits them to and when it can be used.',
        },
        {
          title: 'Online sales and electronic tickets',
          text: 'Connect customer details, relevant pricing, payment and confirmation with electronic QR tickets. Keep the ticket and booking record together throughout the visitor journey.',
        },
        {
          title: 'Reserved seating where applicable',
          text: 'Use the relevant seating arrangements when admission involves a reserved seat. Keep the seat entitlement aligned with the event or session and the ticket that is delivered.',
        },
        {
          title: 'Membership where required',
          text: 'Connect the relevant member relationship, eligibility and agreed benefits to the ticketing journey. Membership rules and available products depend on the venue’s configured program.',
        },
        {
          title: 'Gate access and attendance',
          text: 'Validate the QR credential against the relevant entitlement and give entrance teams a clear result. Record attendance and route admission exceptions to the responsible staff.',
        },
        {
          title: 'Changes and management information',
          text: 'Connect authorised amendments, refunds and ticket status with the booking. Review the relevant sales and attendance information without mixing unused reservations with actual visits.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Set the admission offer',
          text: 'Configure the products, dates, capacity and relevant seating or membership arrangements.',
        },
        {
          title: 'Book and pay',
          text: 'Capture the customer and booking choices and complete the relevant reservation and payment journey.',
        },
        {
          title: 'Deliver and validate',
          text: 'Issue the electronic QR ticket and check the correct entitlement when the visitor arrives.',
        },
        {
          title: 'Review the operation',
          text: 'Manage exceptions and agreed changes and reconcile the relevant sales and attendance records.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=iconic' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Ticketing in OptimoGov?',
          answer:
            'Ticketing is part of Iconic Venues on OptimoGov. Manage admission from online sale or reservation through electronic delivery and entry. Configure reserved seating and membership where relevant.',
        },
        {
          question: 'What does OptimoGov manage for Ticketing?',
          answer:
            'Six areas: admission products and sessions; online sales and electronic tickets; reserved seating where applicable; membership where required; gate access and attendance; changes and management information.',
        },
        {
          question: 'How does the Ticketing journey work?',
          answer:
            'Four steps: set the admission offer; book and pay; deliver and validate; review the operation.',
        },
        {
          question: 'Does Ticketing work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('iconic', '/iconic-ticketing.html'),
  ],
};
