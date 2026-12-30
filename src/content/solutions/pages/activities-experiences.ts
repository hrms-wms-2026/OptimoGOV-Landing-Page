import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Iconic Venues', href: '/iconic-venues.html' },
    ],
    opening: 'Your flagship places, fully run.',
    title: 'Activities & experiences',
    lead: 'Book an activity or experience and allocate the equipment, instructors or supervisors needed to deliver it. Visitors book and pay online, and your team sees exactly what each session needs.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=iconic' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/activities-experiences.webp',
      alt: 'Activities & experiences',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'An activity can only be fulfilled when both the customer’s place and the required resources are available. The equipment and people are part of the booking requirement.',
      items: [
        {
          title: 'The experience and its requirements',
          text: 'Present the activity, duration, session options and relevant participation conditions. Capture the information required for the particular activity, rather than assume a single generic booking form.',
        },
        {
          title: 'Equipment and capacity',
          text: 'Allocate the physical resources needed for the booking. A driving activity may require a car; an underwater activity may require equipment. Resource availability must be considered alongside places offered to guests.',
        },
        {
          title: 'Instructors and supervisors',
          text: 'Connect the required instructor, guide or supervisor to the session where applicable. Teams need a workable allocation of people and equipment for the booked experience.',
        },
        {
          title: 'Preparation and fulfilment',
          text: 'Keep participation documents, joining instructions and operational requirements with the booking. Give delivery staff the confirmed customer, resource and session information they need.',
        },
        {
          title: 'Optional experience vouchers',
          text: 'Offer a specified experience at a fixed price when this add-on is selected. The recipient receives the experience details rather than a displayed cash value, with sale and redemption connected.',
        },
        {
          title: 'Optional cash-value vouchers',
          text: 'Alternatively, a cash voucher carries a monetary value to spend on eligible experiences. Keep its value and agreed redemption rules distinct from an experience-specific voucher.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Choose and check',
          text: 'Select the activity and session and capture the relevant participant requirements.',
        },
        {
          title: 'Allocate resources',
          text: 'Connect the equipment and required instructor or supervisor with the confirmed booking.',
        },
        {
          title: 'Prepare and deliver',
          text: 'Provide joining instructions, review relevant documents and give the delivery team the current fulfilment information.',
        },
        {
          title: 'Record completion',
          text: 'Retain the booking outcome and, where vouchers are selected, connect the relevant sale, redemption and remaining value information.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=iconic' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Activities & experiences in OptimoGov?',
          answer:
            'Activities & experiences is part of Iconic Venues on OptimoGov. Book an activity or experience and allocate the equipment, instructors or supervisors needed to deliver it.',
        },
        {
          question: 'What does OptimoGov manage for Activities & experiences?',
          answer:
            'Six areas: the experience and its requirements; equipment and capacity; instructors and supervisors; preparation and fulfilment; optional experience vouchers; optional cash-value vouchers.',
        },
        {
          question: 'How does the Activities & experiences journey work?',
          answer:
            'Four steps: choose and check; allocate resources; prepare and deliver; record completion.',
        },
        {
          question: 'Does Activities & experiences work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('iconic', '/activities-experiences.html'),
  ],
};
