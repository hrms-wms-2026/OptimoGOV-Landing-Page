import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Iconic Venues', href: '/iconic-venues.html' },
    ],
    opening: 'Your flagship places, fully run.',
    title: 'Venue & space management',
    lead: 'Hire spaces for private events and offer relevant catering, cleaning and engineering services within a venue package. Enquiries, quotes, contracts and payments run in one place, so every event is delivered as agreed.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=iconic' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/venue-space-management.webp',
      alt: 'Venue & space management',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Private event customers need a suitable space and a complete understanding of what the venue will deliver, while venue teams need one agreed operational brief.',
      items: [
        {
          title: 'A space that fits the event',
          text: 'Capture the event purpose, audience, dates, layout and full occupied period. Weddings, conferences, banqueting and exhibitions may need different spaces, configurations and preparation time.',
        },
        {
          title: 'Availability and commercial progression',
          text: 'Connect the enquiry and quotation with the relevant space and booking status. Teams need visibility of what is proposed, agreed and confirmed before committing the venue.',
        },
        {
          title: 'Packages and additional revenue',
          text: 'Build the agreed offer around venue hire with relevant catering, cleaning, engineering or other services. Make inclusions and additional charges clear to the customer.',
        },
        {
          title: 'Detailed delivery requirements',
          text: 'Connect guest numbers, layout, menus, special requirements, equipment and timings with the booking. Service teams need the confirmed brief and a clear record of authorised changes.',
        },
        {
          title: 'Financial and operational completion',
          text: 'Keep agreements, invoices and payment status aligned with the event. Complete the relevant final charges and booking review without assuming that venue hire requires a ticketing purchase.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Understand the enquiry',
          text: 'Capture the event and space requirements, intended timings and desired service package.',
        },
        {
          title: 'Quote and agree',
          text: 'Resolve availability, inclusions, terms and charges and confirm the agreement and relevant payments.',
        },
        {
          title: 'Prepare the venue',
          text: 'Translate the confirmed booking into the operational instructions and resource requirements for each delivery team.',
        },
        {
          title: 'Deliver and reconcile',
          text: 'Record changes and services delivered and complete the relevant financial and customer follow-up.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=iconic' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Venue & space management in OptimoGov?',
          answer:
            'Venue & space management is part of Iconic Venues on OptimoGov. Hire spaces for private events and offer relevant catering, cleaning and engineering services within a venue package.',
        },
        {
          question: 'What does OptimoGov manage for Venue & space management?',
          answer:
            'Five areas: a space that fits the event; availability and commercial progression; packages and additional revenue; detailed delivery requirements; financial and operational completion.',
        },
        {
          question: 'How does the Venue & space management journey work?',
          answer:
            'Four steps: understand the enquiry; quote and agree; prepare the venue; deliver and reconcile.',
        },
        {
          question: 'Does Venue & space management work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('iconic', '/iconic-venue-hire.html'),
  ],
};
