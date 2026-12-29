import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Library rooms',
    lead: 'Specialist room booking that respects each library branch and its operating rules. Patrons book study and meeting rooms online, and each branch keeps its own hours, rules and pricing.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/library-rooms.webp', alt: 'Library rooms' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Library rooms need a booking experience that understands branch-specific hours, fair access and the practical needs of study, meetings and community activities.',
      items: [
        {
          title: 'Find the right branch and room',
          text: 'Customers need to compare capacity, accessibility, layout and equipment. A quiet study room and a community meeting room may have different permitted uses and booking arrangements.',
        },
        {
          title: 'Room hours and booking limits',
          text: 'Room availability can differ from general library opening hours. Configure relevant hire periods, holidays, booking limits and lead times around the branch and the type of room.',
        },
        {
          title: 'Fair access and appropriate use',
          text: 'Capture the intended activity and relevant customer information, apply the local conditions and route exceptions for review. Make it clear when a request is awaiting approval rather than confirmed.',
        },
        {
          title: 'Equipment, setup and charges',
          text: 'Record required equipment, setup and pack-down time and any applicable fees. Keep the confirmation, relevant documents and practical arrival or access instructions together.',
        },
        {
          title: 'Changes and branch administration',
          text: 'Branch teams need a current view of bookings and a clear process for changes and cancellations. Registration for a library program is a related, separate journey when required.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Choose and check',
          text: 'Select the branch and room and review its suitability, bookable hours and conditions.',
        },
        {
          title: 'Request and review',
          text: 'Capture the activity, attendance and equipment needs and complete the relevant approval or payment journey.',
        },
        {
          title: 'Prepare the room',
          text: 'Give the branch team the confirmed room, timings, layout and resource requirements.',
        },
        {
          title: 'Support the customer',
          text: 'Communicate changes and retain the booking outcome; link to course registration only when the program requires it.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Library rooms in OptimoGov?',
          answer:
            'Library rooms is part of Venue & Space Management on OptimoGov. Specialist room booking that respects each library branch and its operating rules.',
        },
        {
          question: 'What does OptimoGov manage for Library rooms?',
          answer:
            'Five areas: find the right branch and room; room hours and booking limits; fair access and appropriate use; equipment, setup and charges; changes and branch administration.',
        },
        {
          question: 'How does the Library rooms journey work?',
          answer:
            'Four steps: choose and check; request and review; prepare the room; support the customer.',
        },
        {
          question: 'Does Library rooms work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/library-rooms.html'),
  ],
};
