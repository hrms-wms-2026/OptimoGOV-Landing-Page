import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Seasonal sports allocations',
    lead: 'Manage seasonal applications and allocation of sports facilities for clubs and regular users. Clubs apply online, your team allocates grounds fairly with clashes flagged, and invoices follow automatically.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/seasonal-sports-allocations.webp',
      alt: 'Seasonal sports allocations',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Seasonal allocation requires a fair assessment of competing requests and a workable program for clubs, grounds staff and council officers.',
      items: [
        {
          title: 'Applications with enough detail',
          text: 'Collect the club, teams, requested grounds, training and competition periods, expected use and supporting documents. Officers need comparable information rather than differently structured submissions.',
        },
        {
          title: 'Competing demands and shared spaces',
          text: 'Review requests across the season, including overlapping times and different uses of the same ground. Availability must take account of existing commitments and periods when a facility cannot be allocated.',
        },
        {
          title: 'Council policy and officer decisions',
          text: 'The allocation process needs clear eligibility, assessment and approval steps. Keep requests, officer decisions and the agreed conditions together so clubs can understand what has been allocated.',
        },
        {
          title: 'Recurring bookings and services',
          text: 'Translate the approved allocation into the relevant booking pattern. Connect lighting, equipment, amenities and service requirements with the season rather than repeatedly entering each individual session.',
        },
        {
          title: 'Changes through the season',
          text: 'Clubs and officers need a controlled way to request amendments, manage closures and maintain current charges and documents. Retain the confirmed program and communications as circumstances change.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Open the application period',
          text: 'Publish the relevant season, available facilities, submission requirements and policy information.',
        },
        {
          title: 'Assess requests',
          text: 'Compare club requirements with available capacity, resolve conflicts and record the approved allocation.',
        },
        {
          title: 'Confirm the program',
          text: 'Communicate conditions, charges and recurring sessions, with the relevant documents and service instructions.',
        },
        {
          title: 'Administer ongoing use',
          text: 'Manage approved changes and closures and review the season’s bookings and facility use.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Seasonal sports allocations in OptimoGov?',
          answer:
            'Seasonal sports allocations is part of Venue & Space Management on OptimoGov. Manage seasonal applications and allocation of sports facilities for clubs and regular users.',
        },
        {
          question: 'What does OptimoGov manage for Seasonal sports allocations?',
          answer:
            'Five areas: applications with enough detail; competing demands and shared spaces; council policy and officer decisions; recurring bookings and services; changes through the season.',
        },
        {
          question: 'How does the Seasonal sports allocations journey work?',
          answer:
            'Four steps: open the application period; assess requests; confirm the program; administer ongoing use.',
        },
        {
          question: 'Does Seasonal sports allocations work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/seasonal-sports.html'),
  ],
};
