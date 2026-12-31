import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Leisure centre & membership – Learn to Swim',
    lead: 'Memberships and classes for your leisure centre, from Learn to Swim to acrobatics and other programs. Members, families and your team work from one customer record.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/an-indoor-leisure-centre-pool.webp',
      alt: 'An indoor leisure centre pool',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Families want to know which class suits their child, when it runs and how to keep their place. Your team needs memberships, classes and spaces to line up.',
      items: [
        {
          title: 'Memberships for your centre',
          text: 'Set out the membership types your centre offers, with their price, length and conditions. Keep each member’s details and status on one customer record.',
        },
        {
          title: 'Learn to Swim classes',
          text: 'Show the levels, days, times and places left. Families choose a class that suits the swimmer, and your team sees who is enrolled.',
        },
        {
          title: 'Acrobatics and other programs',
          text: 'Run acrobatics and other activity programs in the same way as swimming classes, each with its own sessions, capacity and fees.',
        },
        {
          title: 'Pools, courts and rooms',
          text: 'Classes share space with casual visitors, clubs and other bookings. Plan them together so the same space is not booked twice.',
        },
        {
          title: 'Fees, renewals and changes',
          text: 'Keep fees, payments and renewals with the membership or enrolment. Changes, cancellations and refunds follow your centre’s policy.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Set up the program',
          text: 'Set the membership types, classes, levels, capacity and fees.',
        },
        {
          title: 'Join or enrol',
          text: 'People choose a membership or class, give the details you need and pay.',
        },
        {
          title: 'Run the classes',
          text: 'Your team works from up-to-date class lists and tells families about any changes.',
        },
        {
          title: 'Renew and review',
          text: 'Manage renewals and re-enrolments, and see how memberships and classes are used.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Leisure centre & membership – Learn to Swim in OptimoGov?',
          answer:
            'Leisure centre & membership – Learn to Swim is part of Venue & Space Management on OptimoGov. Memberships and classes for your leisure centre, from Learn to Swim to acrobatics and other programs.',
        },
        {
          question: 'What does OptimoGov manage for Leisure centre & membership – Learn to Swim?',
          answer:
            'Five areas: memberships for your centre; Learn to Swim classes; acrobatics and other programs; pools, courts and rooms; fees, renewals and changes.',
        },
        {
          question: 'How does the Leisure centre & membership – Learn to Swim journey work?',
          answer:
            'Four steps: set up the program; join or enrol; run the classes; renew and review.',
        },
        {
          question:
            'Does Leisure centre & membership – Learn to Swim work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/leisure-centre-membership.html'),
  ],
};
