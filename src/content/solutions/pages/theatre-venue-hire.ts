import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Performing arts & theatre – venue hire',
    lead: 'Hire performing arts spaces for an organiser’s event, with relevant services and conditions. For the venue’s own performances, connect event delivery, ticketing, electronic QR tickets and entrance fulfilment on the same platform.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: {
      src: '/assets/images/photos/performing-arts-theatre-venue-hire.webp',
      alt: 'Performing arts & theatre – venue hire',
    },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'A performing arts venue may hire its spaces to an independent organiser and also present its own program. Each needs the right operational journey, with ticketing and admission when required.',
      items: [
        {
          title: 'Venue hire for an organiser',
          text: 'Capture the performance, rehearsal, setup and pack-down periods, audience expectations and spaces required. Hire conditions, agreements and relevant documents belong with the booking.',
        },
        {
          title: 'Technical and front-of-house requirements',
          text: 'Understand stage, sound, lighting, equipment, staffing and audience-service requirements. Connect the agreed services, responsible teams, timings and charges to the production or hire record.',
        },
        {
          title: 'The venue’s own events',
          text: 'When the council or venue presents a performance, it needs to manage the program as an event, not only reserve the room. Connect sessions, audience capacity, selling arrangements and delivery responsibilities.',
        },
        {
          title: 'Ticket sales and reserved seats',
          text: 'Where ticketing is required, support paid or free admission and the relevant reserved-seat arrangements. Keep the attendee, session, payment and seat entitlement connected to the booking.',
        },
        {
          title: 'Electronic tickets and entrance fulfilment',
          text: 'Deliver the electronic ticket with its QR code and connect entrance scanning with the correct event, session and entitlement. Give front-of-house teams the information needed for admission and exceptions.',
        },
        {
          title: 'Independent hire remains available',
          text: 'An organiser can hire the venue without buying council ticketing. If the council provides ticketing or registration technology, responsibilities and any technology fee or revenue share are agreed separately.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Define the delivery model',
          text: 'Establish whether this is independent venue hire or a council/venue-presented event, and agree responsibility for ticketing and audience management.',
        },
        {
          title: 'Prepare the production',
          text: 'Confirm all occupied periods, spaces, services, technical requirements and operational handovers.',
        },
        {
          title: 'Sell and fulfil where required',
          text: 'Publish the relevant sessions and admission options, take bookings and payment, and issue the electronic QR tickets.',
        },
        {
          title: 'Welcome the audience',
          text: 'Scan and validate tickets, check the relevant entitlement and record attendance; route admission issues to the responsible team.',
        },
        {
          title: 'Complete the event',
          text: 'Connect final service charges, booking outcomes, sales and attendance information for reconciliation and review.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Performing arts & theatre – venue hire in OptimoGov?',
          answer:
            'Performing arts & theatre – venue hire is part of Venue & Space Management on OptimoGov. Hire performing arts spaces for an organiser’s event, with relevant services and conditions. For the venue’s own performances, connect event delivery, ticketing, electronic QR tickets and entrance fulfilment on the same platform.',
        },
        {
          question: 'What does OptimoGov manage for Performing arts & theatre – venue hire?',
          answer:
            'Six areas: venue hire for an organiser; technical and front-of-house requirements; the venue’s own events; ticket sales and reserved seats; electronic tickets and entrance fulfilment; independent hire remains available.',
        },
        {
          question: 'How does the Performing arts & theatre – venue hire journey work?',
          answer:
            'Five steps: define the delivery model; prepare the production; sell and fulfil where required; welcome the audience; complete the event.',
        },
        {
          question:
            'Does Performing arts & theatre – venue hire work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/theatre-venue-hire.html'),
  ],
};
