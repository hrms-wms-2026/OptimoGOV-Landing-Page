import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Banners & advertisements',
    lead: 'Manage bookings and applications for council-controlled advertising and banner locations. Applicants see which sites are free, submit artwork and pay online, and your team approves each booking in one place.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/banners-advertisements.jpg',
      alt: 'Banners & advertisements',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Banner and advertising bookings depend on the right location, an approved message, a defined display period and clear installation responsibilities.',
      items: [
        {
          title: 'Locations and display periods',
          text: 'Keep the relevant sites and assets identifiable, with the periods available for booking. Customers need to know which locations are appropriate for their proposed campaign.',
        },
        {
          title: 'Eligibility and artwork review',
          text: 'Collect the applicant, campaign purpose and the material needed for review. Local eligibility, artwork and location conditions must be considered before a request is confirmed.',
        },
        {
          title: 'Approval and commercial terms',
          text: 'Connect the decision, display dates, charges and payment requirements. A booking should make clear what has been approved and which costs or services are included.',
        },
        {
          title: 'Installation and removal',
          text: 'Record responsibility for production, installation and removal and the applicable access arrangements. The confirmed display period must be understood by the customer and operational teams.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Choose the site',
          text: 'Request the relevant locations and display dates and describe the campaign.',
        },
        {
          title: 'Submit and review',
          text: 'Supply the required applicant information and artwork and resolve the relevant approvals.',
        },
        {
          title: 'Confirm the arrangement',
          text: 'Agree dates, fees and responsibilities and communicate the approved booking.',
        },
        {
          title: 'Coordinate completion',
          text: 'Track installation and removal instructions and retain the booking outcome.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Banners & advertisements in OptimoGov?',
          answer:
            'Banners & advertisements is part of Venue & Space Management on OptimoGov. Manage bookings and applications for council-controlled advertising and banner locations.',
        },
        {
          question: 'What does OptimoGov manage for Banners & advertisements?',
          answer:
            'Four areas: locations and display periods; eligibility and artwork review; approval and commercial terms; installation and removal.',
        },
        {
          question: 'How does the Banners & advertisements journey work?',
          answer:
            'Four steps: choose the site; submit and review; confirm the arrangement; coordinate completion.',
        },
        {
          question: 'Does Banners & advertisements work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/banners-advertisements.html'),
  ],
};
