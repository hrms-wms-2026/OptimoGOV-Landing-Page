import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Internal bookings',
    lead: 'Coordinate internal use alongside public bookings on the same platform. Staff book rooms and spaces for council business without double-booking public hirers, and everyone sees the same live availability.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/internal-bookings.webp', alt: 'Internal bookings' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Internal bookings need to be easy for staff while respecting public commitments, controlled spaces and the work required to prepare a room.',
      items: [
        {
          title: 'A dependable view of availability',
          text: 'Staff need to see the relevant internal and public commitments for the facility. Room use, preparation time and operational holds should be understood before another booking is made.',
        },
        {
          title: 'Different rooms, different permissions',
          text: 'A staff meeting room, civic chamber and operational space can require different access and approval arrangements. Capture the organiser, purpose and responsible department with the booking.',
        },
        {
          title: 'Rooms and resources together',
          text: 'The booking may require a particular layout, presentation equipment, refreshments or support staff. Connect those requests to the room and timings so responsible teams can prepare.',
        },
        {
          title: 'Clear changes and ownership',
          text: 'Organisers and officers need to know who can amend or cancel the booking. Keep the revised arrangements and notifications aligned so equipment and services are not prepared for an outdated plan.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Request the space',
          text: 'Choose the room and full occupancy period and describe the meeting or internal activity.',
        },
        {
          title: 'Confirm authority and resources',
          text: 'Apply the relevant permissions, obtain approval where needed and agree the required equipment and services.',
        },
        {
          title: 'Prepare and notify',
          text: 'Share the confirmed arrangements with the organiser and responsible operational teams.',
        },
        {
          title: 'Change or complete',
          text: 'Keep amendments, cancellations and the final record connected to the booking.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Internal bookings in OptimoGov?',
          answer:
            'Internal bookings is part of Venue & Space Management on OptimoGov. Coordinate internal use alongside public bookings on the same platform.',
        },
        {
          question: 'What does OptimoGov manage for Internal bookings?',
          answer:
            'Four areas: a dependable view of availability; different rooms, different permissions; rooms and resources together; clear changes and ownership.',
        },
        {
          question: 'How does the Internal bookings journey work?',
          answer:
            'Four steps: request the space; confirm authority and resources; prepare and notify; change or complete.',
        },
        {
          question: 'Does Internal bookings work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/internal-bookings.html'),
  ],
};
