import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Railway storage',
    lead: 'A dedicated solution for the booking and administration of council-managed railway storage, configured around the assets and operating arrangements involved. Applications, allocations, fees and renewals are managed in one place.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/railway-storage.jpg', alt: 'Railway storage' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Railway storage needs a clear definition of the managed asset, authorised use, customer allocation and the terms that govern continued occupation.',
      items: [
        {
          title: 'Assets and permitted use',
          text: 'Identify each storage asset or space and the uses the authority permits. Relevant dimensions, capacity and operational restrictions must be defined for the assets in scope.',
        },
        {
          title: 'Applications and authorisation',
          text: 'Capture the applicant, intended storage use, requested period and supporting information. Officers need a controlled review before a space is offered or allocated.',
        },
        {
          title: 'Allocation and agreements',
          text: 'Connect the approved customer with the allocated asset, occupation dates, charges and agreement. Keep changes to the allocation and terms visible to responsible officers.',
        },
        {
          title: 'Access and ongoing administration',
          text: 'Record agreed access instructions and responsible contacts, with payment, renewal and expiry requirements. Physical access systems and specialist railway interfaces are separate scope decisions.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Define the service',
          text: 'Agree the asset register, permitted uses, capacity and administration responsibilities.',
        },
        {
          title: 'Assess the request',
          text: 'Collect the application and supporting documents and confirm its suitability for the relevant asset.',
        },
        {
          title: 'Allocate and agree',
          text: 'Approve the space, record the occupation terms and connect the relevant charges and documentation.',
        },
        {
          title: 'Administer the allocation',
          text: 'Manage changes, communications and agreed renewal or termination requirements.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Railway storage in OptimoGov?',
          answer:
            'Railway storage is part of Venue & Space Management on OptimoGov. A dedicated solution for the booking and administration of council-managed railway storage, configured around the assets and operating arrangements in scope.',
        },
        {
          question: 'What does OptimoGov manage for Railway storage?',
          answer:
            'Four areas: assets and permitted use; applications and authorisation; allocation and agreements; access and ongoing administration.',
        },
        {
          question: 'How does the Railway storage journey work?',
          answer:
            'Four steps: define the service; assess the request; allocate and agree; administer the allocation.',
        },
        {
          question: 'Does Railway storage work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/railway-storage.html'),
  ],
};
