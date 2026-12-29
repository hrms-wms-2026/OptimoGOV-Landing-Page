import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Waste Management', href: '/waste-management.html' },
    ],
    opening: 'Collections made simple.',
    title: 'Bulky waste collection',
    lead: 'Bring the collection request, relevant policy, payment and operational delivery into a connected resident service. Residents book online, crews get clear collection runs, and every request is tracked to completion.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=waste' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/bulky-waste-collection.webp',
      alt: 'Bulky waste collection',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Residents need to know whether they are eligible, what can be collected, when to put it out and what happens if the collection cannot be completed.',
      items: [
        {
          title: 'Address and service eligibility',
          text: 'Capture the collection property and customer details and apply the authority’s service rules. The correct address and service area determine which collection options can be offered.',
        },
        {
          title: 'Items and collection conditions',
          text: 'Ask for the relevant item categories and quantities and explain accepted items, exclusions and presentation instructions. The booking needs enough detail for both the resident and collection team to understand the request.',
        },
        {
          title: 'Dates and operational capacity',
          text: 'Connect the requested collection with the relevant available schedule and booking cut-offs. Council policy determines entitlements, charges and any limits; these should be clear before confirmation.',
        },
        {
          title: 'Collection instructions and delivery',
          text: 'Keep the location, items and relevant access information with the collection record. Give operations the agreed schedule and connect driver or contractor workflows within the deployment scope.',
        },
        {
          title: 'Changes and unsuccessful collections',
          text: 'Residents need a clear way to amend or cancel within policy. Record collection completion or the reason for an exception and communicate the next step rather than leaving the request unresolved.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Check and request',
          text: 'Confirm the property and eligible service and capture the items and collection location.',
        },
        {
          title: 'Choose and confirm',
          text: 'Present the relevant dates, conditions and charges if applicable, then issue the booking confirmation and preparation instructions.',
        },
        {
          title: 'Prepare and collect',
          text: 'Make the scheduled request available to the responsible collection team with the details needed to fulfil it.',
        },
        {
          title: 'Record the outcome',
          text: 'Connect completion or exceptions to the request, notify the resident as appropriate and retain service history.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=waste' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Bulky waste collection in OptimoGov?',
          answer:
            'Bulky waste collection is part of Waste Management on OptimoGov. Bring the collection request, relevant policy, payment and operational delivery into a connected resident service.',
        },
        {
          question: 'What does OptimoGov manage for Bulky waste collection?',
          answer:
            'Five areas: address and service eligibility; items and collection conditions; dates and operational capacity; collection instructions and delivery; changes and unsuccessful collections.',
        },
        {
          question: 'How does the Bulky waste collection journey work?',
          answer:
            'Four steps: check and request; choose and confirm; prepare and collect; record the outcome.',
        },
        {
          question: 'Does Bulky waste collection work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('waste', '/bulky-waste.html'),
  ],
};
