import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Iconic Venues', href: '/iconic-venues.html' },
    ],
    opening: 'Your flagship places, fully run.',
    title: 'Membership management',
    lead: 'Memberships for your landmark venue. Keep members, their benefits, payments and renewals together, alongside your ticketing, hospitality and events.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=iconic' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/iconic-venues-2.webp',
      alt: 'An audience in a landmark theatre',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Members expect their benefits to be recognised every time they book or visit. Your team needs to know who is a member, what they are entitled to and when they are due to renew.',
      items: [
        {
          title: 'Membership types and benefits',
          text: 'Set out each membership type with its price, length and benefits, so customers and staff see the same terms.',
        },
        {
          title: 'Joining and member details',
          text: 'Capture the details you need when someone joins, and keep them on the same customer record as their bookings and tickets.',
        },
        {
          title: 'Tickets, events and offers',
          text: 'Connect membership to your ticketing and events, so agreed member prices and offers reach the right people.',
        },
        {
          title: 'Payments, renewals and changes',
          text: 'Keep payments and renewal dates with the membership. Upgrades, cancellations and refunds follow your venue’s policy.',
        },
        {
          title: 'A clear view of your members',
          text: 'See current members, renewals due and how benefits are used, so your team can plan offers and communication.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Set up the membership',
          text: 'Agree the types, prices, benefits and conditions.',
        },
        {
          title: 'Welcome the member',
          text: 'Take the application, confirm the details and record the payment.',
        },
        {
          title: 'Use the benefits',
          text: 'Recognise the member when they book, buy tickets or visit.',
        },
        {
          title: 'Renew and review',
          text: 'Manage renewals and changes, and see which benefits members value.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=iconic' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Membership management in OptimoGov?',
          answer:
            'Membership management is part of Iconic Venues on OptimoGov. Memberships for your landmark venue, with members, their benefits, payments and renewals kept together.',
        },
        {
          question: 'What does OptimoGov manage for Membership management?',
          answer:
            'Five areas: membership types and benefits; joining and member details; tickets, events and offers; payments, renewals and changes; a clear view of your members.',
        },
        {
          question: 'How does the Membership management journey work?',
          answer:
            'Four steps: set up the membership; welcome the member; use the benefits; renew and review.',
        },
        {
          question: 'Does Membership management work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('iconic', '/membership-management.html'),
  ],
};
