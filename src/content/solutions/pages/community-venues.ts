import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Community venues',
    lead: 'Hire halls and rooms with the relevant policy, pricing and services built into the journey. Residents and community groups see what is available and book online, while your team handles approvals, bonds and invoices in one place.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/community-venues.webp', alt: 'Community venues' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'A hall booking is also an agreement about who can use the space, how it will be prepared, what it will cost and who is responsible afterwards.',
      items: [
        {
          title: 'The right venue for the function',
          text: 'Hirers need to understand room capacity, layout, accessibility, kitchen facilities and available equipment before choosing. A birthday celebration, community meeting and commercial workshop can have different requirements within the same hall.',
        },
        {
          title: 'Time for the whole booking',
          text: 'The diary must account for setup, the function and pack-down, alongside recurring bookings and periods unavailable for hire. Officers need to understand the complete occupancy period before confirming another booking.',
        },
        {
          title: 'Policy, documents and approval',
          text: 'The intended activity determines the information to collect and the review required. Connect the relevant hire conditions, insurance documents, responsible contacts and officer decisions to the booking rather than separate email chains.',
        },
        {
          title: 'A clear financial agreement',
          text: 'Present the applicable hirer category, room charges and agreed services. Keep quotations, deposits or bonds where required, invoices and payment status connected so the customer and council understand what has been agreed.',
        },
        {
          title: 'Ready for the day and afterwards',
          text: 'Catering, cleaning, equipment and access arrangements need clear instructions. After use, officers need a record of inspections, changes, additional charges and the agreed completion of the booking.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Discover and request',
          text: 'Choose the facility and dates, describe the function and expected attendance, and request the rooms, layout and services needed.',
        },
        {
          title: 'Review and agree',
          text: 'Capture the required documents, resolve conditions and confirm the quotation, approval and hire agreement.',
        },
        {
          title: 'Prepare and deliver',
          text: 'Give the relevant teams the confirmed timings, equipment and service instructions, and communicate access arrangements to the hirer.',
        },
        {
          title: 'Complete and reconcile',
          text: 'Record the outcome, deal with approved changes or post-hire charges and retain the booking and customer history.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Community venues in OptimoGov?',
          answer:
            'Community venues is part of Venue & Space Management on OptimoGov. Hire halls and rooms with the relevant policy, pricing and services built into the journey.',
        },
        {
          question: 'What does OptimoGov manage for Community venues?',
          answer:
            'Five areas: the right venue for the function; time for the whole booking; policy, documents and approval; a clear financial agreement; ready for the day and afterwards.',
        },
        {
          question: 'How does the Community venues journey work?',
          answer:
            'Four steps: discover and request; review and agree; prepare and deliver; complete and reconcile.',
        },
        {
          question: 'Does Community venues work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/community-venues.html'),
  ],
};
