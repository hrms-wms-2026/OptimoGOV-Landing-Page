import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Spaces and events across schools.',
    title: 'Schools & Education',
    lead: "Two specialist solutions for multiple schools: facility and space management, and school event management. Hire out halls, rooms and grounds out of hours, run school events with free or paid tickets, and keep every school's rules in place.",
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=schools' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/schools-education.webp', alt: 'Schools & Education' },
  },
  sections: [
    {
      kind: 'solutions',
      title: 'Two solutions. One platform.',
      intro: 'Each one has its own customer and officer journey. Use one, or connect several.',
      demo: '/contact.html?solution=schools',
      items: [
        {
          id: 'p-school-facilities',
          name: 'Facility and space management for multiple schools',
          href: '/school-facilities.html',
          text: 'Manage facilities across multiple schools: suitable spaces, availability, intended use, approvals, access, equipment, charges and booking administration. Halls, rooms, courts and grounds are examples within this solution.',
          image: '/assets/images/photos/facility-and-space-management-for-multiple.webp',
          points: [
            'Multiple schools, distinct facilities',
            'Availability and intended use',
            'Approvals and evidence',
            'Access, preparation and services',
            'Charges and ongoing administration',
          ],
          action: 'Explore more Facility and space management for multiple schools',
        },
        {
          id: 'p-school-events',
          name: 'School event management',
          href: '/school-events.html',
          text: 'Manage concerts, fundraising events and parents’ meetings with paid tickets or free reservations. Connect capacity, reserved seats even when free, electronic tickets, entrance validation and attendance.',
          image: '/assets/images/photos/school-event-management.webp',
          points: [
            'The right event format',
            'Paid tickets or free admission',
            'Reserved seats, including free events',
            'Confirmation and electronic fulfilment',
            'Entrance and attendance',
            'Changes and event review',
          ],
          action: 'Explore more School event management',
        },
      ],
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Schools & Education in OptimoGov?',
          answer:
            'Schools & Education is one of nine OptimoGov solutions. Two specialist solutions for multiple schools: facility and space management, and school event management. Connect school facility hire with the relevant administration, and support paid or free school events with seat reservations and admission.',
        },
        {
          question: 'What does Schools & Education include?',
          answer:
            'Two parts: facility and space management for multiple schools; school event management.',
        },
        {
          question: 'Can each part be used on its own?',
          answer:
            'Yes. Each part has its own customer and officer journey. Use one, or connect several, with no required order.',
        },
        {
          question: 'Does Schools & Education work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('schools'),
  ],
};
