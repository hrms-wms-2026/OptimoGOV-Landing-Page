import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Handled with care.',
    title: 'Cemetery Management',
    lead: 'Burials, plots, memorials and records managed with care, with applications, fees and renewals on one platform. Families get a clear, respectful process, and your team has every record in one place when it matters most.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=cemetery' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/cemetery-management.webp', alt: 'Cemetery Management' },
  },
  sections: [
    {
      kind: 'detail',
      id: 'detail',
      title: 'In detail. How it works',
      summary:
        'Burials, plots, memorials and records managed with care, with applications, fees and renewals on one platform.',
      context:
        'Families and the officers who support them need clear information, careful records and a simple process at a difficult time.',
      points: [
        {
          title: 'Burials and interments',
          text: 'Take burial and interment requests, check plot availability and record the service details, dates and responsible contacts in one place.',
        },
        {
          title: 'Plot and memorial management',
          text: 'Keep a current record of each plot, its location, status and holder, with memorial applications linked to the plot.',
        },
        {
          title: 'Applications, permits and records',
          text: 'Collect applications and supporting documents, route them to the right officer for review and keep each decision with the record.',
        },
        {
          title: 'Fees, renewals and reporting',
          text: 'Apply the right fees, manage renewals when they fall due and report on activity and income.',
        },
      ],
      steps: [
        {
          title: 'Receive the request',
          text: 'Capture the applicant, the service or memorial requested and the plot details.',
        },
        {
          title: 'Review and confirm',
          text: 'Check availability and documents, route the request for approval and confirm the fees.',
        },
        {
          title: 'Deliver the service',
          text: 'Share the confirmed dates and instructions with the responsible team.',
        },
        {
          title: 'Keep the record',
          text: 'Retain the plot, memorial and payment history, and manage renewals over time.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=cemetery' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Cemetery Management in OptimoGov?',
          answer:
            'Cemetery Management is one of nine OptimoGov solutions. Burials, plots, memorials and records managed with care, with applications, fees and renewals on one platform.',
        },
        {
          question: 'How does the Cemetery Management journey work?',
          answer:
            'Four steps: receive the request; review and confirm; deliver the service; keep the record.',
        },
        {
          question: 'Does Cemetery Management work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('cemetery'),
  ],
};
