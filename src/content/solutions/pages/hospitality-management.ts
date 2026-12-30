import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Iconic Venues', href: '/iconic-venues.html' },
    ],
    opening: 'Your flagship places, fully run.',
    title: 'Hospitality management',
    lead: 'Connect the entire hospitality supply chain, including B2B and B2C. Create premium packages and connect inventory, customers, payments and guest fulfilment.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=iconic' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/hospitality-management.webp',
      alt: 'Hospitality management',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Hospitality teams need to manage the complete package and its supply chain, not only sell an admission ticket. Corporate buyers, individual guests and delivery teams need different views of the same booking.',
      items: [
        {
          title: 'Packages from connected inventory',
          text: 'Bring the relevant ticket, session and hospitality components into the product being sold. Availability and package inclusions need to remain aligned across the agreed selling channels.',
        },
        {
          title: 'B2B and B2C sales',
          text: 'Corporate enquiries, quotations and contracts can involve a different buying process from direct online purchase. Keep customer, inventory, commercial documents and confirmed commitments connected.',
        },
        {
          title: 'Guest and service information',
          text: 'Capture the guests, dietary or other relevant service requirements and package entitlements. The information needed for fulfilment must remain connected to the customer’s booking.',
        },
        {
          title: 'Operational preparation and admission',
          text: 'Coordinate the relevant table or hospitality arrangements, guest lists and service instructions. Where admission is included, connect electronic credentials and ticket validation to the agreed entitlement.',
        },
        {
          title: 'Additional specialist requirements',
          text: 'Where selected, extend the core hospitality journey with travel and accommodation, sponsorship or private-suite management. Agree each service and its responsibilities rather than imply that every package includes all additions.',
        },
        {
          title: 'Commercial and delivery visibility',
          text: 'Connect payment, agreed changes and relevant fulfilment records so teams can reconcile the program. Reporting should help explain what was sold and what was delivered.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Configure the offer',
          text: 'Establish the available components, packages, prices and selling arrangements.',
        },
        {
          title: 'Sell and confirm',
          text: 'Manage the relevant corporate or direct booking journey and connect agreement, payment and inventory.',
        },
        {
          title: 'Prepare the guest experience',
          text: 'Collect guest requirements and coordinate entitlements, hospitality plans and operational instructions.',
        },
        {
          title: 'Fulfil and reconcile',
          text: 'Deliver the agreed services, validate relevant entitlements and retain the commercial and delivery outcome.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=iconic' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Hospitality management in OptimoGov?',
          answer:
            'Hospitality management is part of Iconic Venues on OptimoGov. Connect the entire hospitality supply chain, including B2B and B2C. Create premium packages and connect inventory, customers, payments and guest fulfilment.',
        },
        {
          question: 'What does OptimoGov manage for Hospitality management?',
          answer:
            'Six areas: packages from connected inventory; b2B and B2C sales; guest and service information; operational preparation and admission; additional specialist requirements; commercial and delivery visibility.',
        },
        {
          question: 'How does the Hospitality management journey work?',
          answer:
            'Four steps: configure the offer; sell and confirm; prepare the guest experience; fulfil and reconcile.',
        },
        {
          question: 'Does Hospitality management work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('iconic', '/hospitality-management.html'),
  ],
};
