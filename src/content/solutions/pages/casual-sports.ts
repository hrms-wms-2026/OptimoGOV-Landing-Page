import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Casual sports & recreation',
    lead: 'A dedicated booking journey for casual use of courts, grounds and recreation facilities. People find a free slot, pay and get confirmed online, and your team sees every court and ground in one calendar.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/casual-sports-recreation.webp',
      alt: 'Casual sports & recreation',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'A player wants to know which court or ground suits their sport, when it is available, what is included and whether the booking can go ahead.',
      items: [
        {
          title: 'Choose a suitable playing space',
          text: 'Identify the sport, court or field, surface and available facilities. A full ground, part of a playing area and an indoor court may have different capacity, permitted-use and equipment requirements.',
        },
        {
          title: 'Availability that reflects the operation',
          text: 'Casual availability must sit alongside seasonal allocations, regular users, internal reservations and maintenance. Booking windows and session lengths need to reflect how each facility is actually managed.',
        },
        {
          title: 'Equipment, lighting and preparation',
          text: 'Understand whether the booking needs goals, nets, other equipment or lighting. Capture the relevant preparation and access requirements with the session so officers and facility teams work from the same information.',
        },
        {
          title: 'Price, payment and confirmation',
          text: 'Show the relevant hire category, session charges and agreed additions before confirmation. Keep payment and booking status together, with clear instructions about where to go and how to access the facility.',
        },
        {
          title: 'Closures and booking changes',
          text: 'When weather, ground condition or maintenance affects use, teams need to identify affected bookings and communicate the decision. Changes, cancellations and any resulting charges or refunds follow the authority’s policy.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Find the session',
          text: 'Select the sport, location, date and duration, then check suitability, available times and relevant conditions.',
        },
        {
          title: 'Confirm the requirements',
          text: 'Capture the customer, intended use and required equipment or services; apply the relevant price and approval route.',
        },
        {
          title: 'Book and prepare',
          text: 'Complete the agreed booking and payment journey and make the confirmed session visible to the responsible facility team.',
        },
        {
          title: 'Manage the outcome',
          text: 'Communicate operational changes, record cancellations or exceptions and review how the facility is being used.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Casual sports & recreation in OptimoGov?',
          answer:
            'Casual sports & recreation is part of Venue & Space Management on OptimoGov. A dedicated booking journey for casual use of courts, grounds and recreation facilities.',
        },
        {
          question: 'What does OptimoGov manage for Casual sports & recreation?',
          answer:
            'Five areas: choose a suitable playing space; availability that reflects the operation; equipment, lighting and preparation; price, payment and confirmation; closures and booking changes.',
        },
        {
          question: 'How does the Casual sports & recreation journey work?',
          answer:
            'Four steps: find the session; confirm the requirements; book and prepare; manage the outcome.',
        },
        {
          question: 'Does Casual sports & recreation work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/casual-sports.html'),
  ],
};
