import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Collections made simple.',
    title: 'Waste Management',
    lead: 'Specialist solutions for collection requests and the teams delivering bulky and general waste services. Residents book and pay online, crews get clear runs, and customer service sees every request from start to finish.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=waste' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/waste-management.webp', alt: 'Waste Management' },
  },
  sections: [
    {
      kind: 'solutions',
      title: 'Two solutions. One platform.',
      intro: 'Each one has its own customer and officer journey. Use one, or connect several.',
      demo: '/contact.html?solution=waste',
      items: [
        {
          id: 'p-bulky-waste',
          name: 'Bulky waste collection',
          href: '/bulky-waste.html',
          text: 'Capture the eligible property, accepted items, collection date and preparation information; connect the resident request with scheduling, operational delivery and collection outcomes.',
          image: '/assets/images/photos/bulky-waste-collection.webp',
          points: [
            'Address and service eligibility',
            'Items and collection conditions',
            'Dates and operational capacity',
            'Collection instructions and delivery',
            'Changes and unsuccessful collections',
          ],
          action: 'Explore more Bulky waste collection',
        },
        {
          id: 'p-general-waste',
          name: 'General waste collection (bin collection)',
          href: '/general-waste.html',
          text: 'Connect property and service information, customer request types, responsible teams and agreed operational interfaces, with updates, resolution and service history.',
          image: '/assets/images/photos/general-waste-collection-bin-collection.webp',
          points: [
            'Property and service information',
            'A clear request type',
            'Ownership and operational handover',
            'Customer updates and resolution',
            'Service visibility',
          ],
          action: 'Explore more General waste collection (bin collection)',
        },
      ],
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Waste Management in OptimoGov?',
          answer:
            'Waste Management is one of nine OptimoGov solutions. Specialist solutions for collection requests and the teams delivering bulky and general waste services.',
        },
        {
          question: 'What does Waste Management include?',
          answer: 'Two parts: bulky waste collection; general waste collection (bin collection).',
        },
        {
          question: 'Can each part be used on its own?',
          answer:
            'Yes. Each part has its own customer and officer journey. Use one, or connect several, with no required order.',
        },
        {
          question: 'Does Waste Management work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('waste'),
  ],
};
