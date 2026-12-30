import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Schools & Education', href: '/schools-education.html' },
    ],
    opening: 'Spaces and events across schools.',
    title: 'Facility and space management for multiple schools',
    lead: "Manage facilities and spaces across multiple schools. Provide the appropriate hire and administration journey for each school's halls, rooms and sports courts, with each school's rules, pricing and approvals in place.",
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=schools' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/facility-and-space-management-for-multiple.webp',
      alt: 'Facility and space management for multiple schools',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'School facility hire needs to understand the individual school, the space being used and the practical arrangements for safe, well-prepared use outside the school program.',
      items: [
        {
          title: 'Multiple schools, distinct facilities',
          text: 'Organise the schools and the spaces each makes available. Halls, rooms, courts and grounds have different capacity, equipment and use requirements; these are facility examples within one solution.',
        },
        {
          title: 'Availability and intended use',
          text: 'Capture dates, the full occupied period and the purpose of hire. The relevant school timetable, existing commitments and local availability decisions need to be considered before confirming use.',
        },
        {
          title: 'Approvals and evidence',
          text: 'Collect the hirer’s responsible contact and the documents required by the school or authority. Apply the relevant review and conditions rather than assuming that every request can be confirmed automatically.',
        },
        {
          title: 'Access, preparation and services',
          text: 'Connect room layout, equipment, caretaker or other agreed services with the hire. Record how the customer will access the space and who is responsible for preparation and completion.',
        },
        {
          title: 'Charges and ongoing administration',
          text: 'Keep the agreed fee, documents, payment and booking changes together. Officers need relevant visibility across schools while retaining the administration arrangements appropriate to each site.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Find the school facility',
          text: 'Select the school and suitable hall, room, court or ground and describe the required use.',
        },
        {
          title: 'Review and agree',
          text: 'Confirm availability, required documents, approval, charges and conditions of hire.',
        },
        {
          title: 'Prepare for use',
          text: 'Communicate access, layout, equipment and service requirements to the hirer and relevant school team.',
        },
        {
          title: 'Complete the booking',
          text: 'Record changes and the outcome and complete the agreed financial and post-use administration.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=schools' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Facility and space management for multiple schools in OptimoGov?',
          answer:
            'Facility and space management for multiple schools is part of Schools & Education on OptimoGov. Manage facilities and spaces across multiple schools. Provide the appropriate hire and administration journey for each school’s halls, rooms, sports courts and grounds.',
        },
        {
          question:
            'What does OptimoGov manage for Facility and space management for multiple schools?',
          answer:
            'Five areas: multiple schools, distinct facilities; availability and intended use; approvals and evidence; access, preparation and services; charges and ongoing administration.',
        },
        {
          question: 'How does the Facility and space management for multiple schools journey work?',
          answer:
            'Four steps: find the school facility; review and agree; prepare for use; complete the booking.',
        },
        {
          question:
            'Does Facility and space management for multiple schools work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('schools', '/school-facilities.html'),
  ],
};
