import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Parks & open spaces',
    lead: 'Manage hire and approved use of parks, reserves and public open spaces. Weddings, picnics, fitness groups and events book online, with the right conditions, fees and approvals attached.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/parks-open-spaces.webp', alt: 'Parks & open spaces' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Outdoor hire brings together the location, proposed use, site conditions and the services needed to leave the space ready for the wider community.',
      items: [
        {
          title: 'Location, footprint and timing',
          text: 'Identify the specific area, activity, expected attendance and complete occupancy period. Setup, supplier access and pack-down can affect other bookings and public use of the same location.',
        },
        {
          title: 'Application evidence',
          text: 'Collect the documents appropriate to the proposed use, such as a site plan, insurance information and risk documentation. Required evidence varies by authority, site and event type.',
        },
        {
          title: 'Reviews and conditions',
          text: 'Different proposals may involve parks, events, environmental or other responsible teams. Keep their requests, decisions and agreed conditions with the application and booking record.',
        },
        {
          title: 'Services and site preparation',
          text: 'Understand requirements for power, water, toilets, waste services, equipment or ground protection where applicable. Agree who supplies each service and pass the confirmed instructions to the relevant team.',
        },
        {
          title: 'Changes and reinstatement',
          text: 'Outdoor plans can change because of conditions or other operational decisions. Manage the affected booking, communication, inspections and agreed reinstatement or additional charges through the relevant process.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Describe the use',
          text: 'Select the area and dates and capture the activity, attendance, site footprint and service requirements.',
        },
        {
          title: 'Coordinate the reviews',
          text: 'Gather the required documents and route the proposal to responsible officers for decisions and conditions.',
        },
        {
          title: 'Confirm and prepare',
          text: 'Agree the booking, charges and services and communicate the approved operational arrangements.',
        },
        {
          title: 'Deliver and restore',
          text: 'Manage authorised changes, record the condition and outcome and complete the relevant post-use administration.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Parks & open spaces in OptimoGov?',
          answer:
            'Parks & open spaces is part of Venue & Space Management on OptimoGov. Manage hire and approved use of parks, reserves and public open spaces.',
        },
        {
          question: 'What does OptimoGov manage for Parks & open spaces?',
          answer:
            'Five areas: location, footprint and timing; application evidence; reviews and conditions; services and site preparation; changes and reinstatement.',
        },
        {
          question: 'How does the Parks & open spaces journey work?',
          answer:
            'Four steps: describe the use; coordinate the reviews; confirm and prepare; deliver and restore.',
        },
        {
          question: 'Does Parks & open spaces work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/parks-open-spaces.html'),
  ],
};
