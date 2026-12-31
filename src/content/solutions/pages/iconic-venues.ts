import type { PageContent } from '../../page-content.types';
import { otherAreas } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [{ label: 'Solutions', href: '/solutions.html' }],
    opening: 'Your flagship places, fully run.',
    title: 'Iconic Venues',
    lead: 'Choose from five specialist solutions for landmark venues, supported by the same enterprise platform. Hire spaces, sell packages, run ticketing and deliver activities from one system, so your flagship places get the care they deserve.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=iconic' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/iconic-venues.webp', alt: 'Iconic Venues' },
  },
  sections: [
    {
      kind: 'solutions',
      title: 'Five solutions. One platform.',
      intro: 'Each one has its own customer and officer journey. Use one, or connect several.',
      demo: '/contact.html?solution=iconic',
      items: [
        {
          id: 'p-iconic-venue-hire',
          name: 'Venue & space management',
          href: '/iconic-venue-hire.html',
          text: 'Private event hire with occupancy periods, layouts, agreements and payments; connect catering, cleaning, engineering and other agreed services for fulfilment and additional revenue.',
          image: '/assets/images/photos/venue-space-management.webp',
          points: [
            'A space that fits the event',
            'Availability and commercial progression',
            'Packages and additional revenue',
            'Detailed delivery requirements',
            'Financial and operational completion',
          ],
          action: 'Explore more Venue & space management',
        },
        {
          id: 'p-hospitality-management',
          name: 'Hospitality management',
          href: '/hospitality-management.html',
          text: 'Manage the entire hospitality supply chain, including B2B and B2C, with connected packages, inventory, customer sales, guests, payment and delivery requirements.',
          image: '/assets/images/photos/hospitality-management.webp',
          points: [
            'Packages from connected inventory',
            'B2B and B2C sales',
            'Guest and service information',
            'Operational preparation and admission',
            'Additional specialist requirements',
            'Commercial and delivery visibility',
          ],
          action: 'Explore more Hospitality management',
        },
        {
          id: 'p-membership',
          name: 'Membership management',
          href: '/membership-management.html',
          text: 'Memberships for your landmark venue, with members, their benefits, payments and renewals kept together.',
          image: '/assets/images/photos/iconic-venues-2.webp',
          points: [
            'Membership types and benefits',
            'Joining and member details',
            'Tickets, events and offers',
            'Payments, renewals and changes',
            'A clear view of your members',
          ],
          action: 'Explore more Membership management',
        },
        {
          id: 'p-iconic-ticketing',
          name: 'Ticketing',
          href: '/iconic-ticketing.html',
          text: 'Connect admission products, capacity, electronic QR tickets and gate validation, with reserved seating and membership where relevant to the venue.',
          image: '/assets/images/photos/ticketing.jpg',
          points: [
            'Admission products and sessions',
            'Online sales and electronic tickets',
            'Reserved seating where applicable',
            'Membership where required',
            'Gate access and attendance',
            'Changes and management information',
          ],
          action: 'Explore more Ticketing',
        },
        {
          id: 'p-activities-experiences',
          name: 'Activities & experiences',
          href: '/activities-experiences.html',
          text: 'Book the activity, allocate the required equipment and people, capture participation requirements and fulfil the session. Experience-specific and cash-value voucher management are optional.',
          image: '/assets/images/photos/activities-experiences.webp',
          points: [
            'The experience and its requirements',
            'Equipment and capacity',
            'Instructors and supervisors',
            'Preparation and fulfilment',
            'Optional experience vouchers',
            'Optional cash-value vouchers',
          ],
          action: 'Explore more Activities & experiences',
        },
      ],
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Iconic Venues in OptimoGov?',
          answer:
            'Iconic Venues is one of nine OptimoGov solutions. Choose from five specialist solutions for landmark venues, supported by the same enterprise platform.',
        },
        {
          question: 'What does Iconic Venues include?',
          answer:
            'Five parts: venue & space management; hospitality management; membership management; ticketing; activities & experiences.',
        },
        {
          question: 'Can each part be used on its own?',
          answer:
            'Yes. Each part has its own customer and officer journey. Use one, or connect several, with no required order.',
        },
        {
          question: 'Does Iconic Venues work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    otherAreas('iconic'),
  ],
};
