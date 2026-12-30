import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Regulatory applications and licences.',
    title: 'Planning, Approvals & Permits',
    lead: "Take applications online and move each one from assessment to approval. Applicants see what they need before they apply, your team works from one queue with the right checks and fees, and every decision is recorded against the customer's record.",
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=permits' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/planning-approvals-permits.webp',
      alt: 'Planning, Approvals & Permits',
    },
  },
  sections: [
    {
      kind: 'ticks',
      title: 'Permit types. One process.',
      intro: 'Each permit type has its own questions, evidence, decisions and renewals.',
      items: [
        'Planning permission and development applications',
        'Alcohol and business licences',
        'Trading and street activity permits',
        'Environmental and other regulatory permits',
        'Application assessment and approvals',
        'Inspections, renewals and compliance',
      ],
    },
    {
      kind: 'detail',
      id: 'detail',
      title: 'In detail. How it works',
      summary:
        'A broad permit-management solution for government-defined permit types and approval processes.',
      context:
        'Different permit types need different evidence, decisions, conditions and renewal arrangements. A permit is more than a venue booking.',
      points: [
        {
          title: 'The right application for the permit',
          text: 'Use the permit type to determine the questions, documents and applicant details required. Capture the proposed activity, location and period where these are relevant.',
        },
        {
          title: 'Clear review responsibilities',
          text: 'Route the application to the relevant officers and record requests for further information. Keep the applicant informed about what is needed and the status of the request.',
        },
        {
          title: 'Decision and conditions',
          text: 'Connect the decision, authorised scope and applicable conditions to the permit record. Supporting evidence and officer actions need to remain available for subsequent administration.',
        },
        {
          title: 'Charges and issued documents',
          text: 'Connect the relevant application or permit fees, payment status and approved documentation. Keep the issued permit identifiable against the applicant and authorised activity.',
        },
        {
          title: 'Expiry, variation and renewal',
          text: 'Administer changes, renewal requirements and expiry communications according to the permit type. The workflow should distinguish a new request from an amendment or continuing authorisation.',
        },
      ],
      steps: [
        {
          title: 'Select and submit',
          text: 'Identify the permit type and complete the relevant questions and document requirements.',
        },
        {
          title: 'Assess and clarify',
          text: 'Route the review, request missing information and record the responsible officers’ decisions.',
        },
        {
          title: 'Approve and issue',
          text: 'Confirm the authorised scope, conditions and charges and provide the relevant document.',
        },
        {
          title: 'Manage ongoing validity',
          text: 'Keep variations, expiry, renewal communications and the application history together.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=permits' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Planning, Approvals & Permits in OptimoGov?',
          answer:
            'Planning, Approvals & Permits is one of nine OptimoGov solutions. Take applications online and move each one from assessment to approval.',
        },
        {
          question: 'How does the Planning, Approvals & Permits journey work?',
          answer:
            'Four steps: select and submit; assess and clarify; approve and issue; manage ongoing validity.',
        },
        {
          question: 'Does Planning, Approvals & Permits work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('permits'),
  ],
};
