import type { PageContent } from '../../page-content.types';
import { moreInArea } from '../related';

export const content: PageContent = {
  hero: {
    breadcrumbs: [
      { label: 'Solutions', href: '/solutions.html' },
      { label: 'Venue & Space Management', href: '/venue-space-management.html' },
    ],
    opening: 'Hire the place.',
    title: 'Camping',
    lead: 'Configure camping journeys around the sites and operating rules managed by your authority. Visitors check availability and book online, and your team manages sites, fees and arrivals from one calendar.',
    actions: [
      { label: 'Book a demo', href: '/contact.html?solution=venues' },
      { label: 'Enquire', href: '/contact.html#enquire' },
    ],
    image: { src: '/assets/images/photos/camping.jpg', alt: 'Camping' },
  },
  sections: [
    {
      kind: 'cards',
      title: 'What it handles. Built around your requirements.',
      intro:
        'Camping customers need confidence that the selected site suits their stay, while operators need an accurate view of capacity, arrivals and site requirements.',
      items: [
        {
          title: 'A suitable site for the stay',
          text: 'Describe the bookable location, accommodation or pitch type and the facilities provided. Capture the relevant party and equipment details so the request can be assessed against the site’s conditions.',
        },
        {
          title: 'Dates, occupancy and availability',
          text: 'Connect arrival and departure dates with the available site or capacity. Opening periods, closures and locally defined stay rules need to be reflected in the agreed booking journey.',
        },
        {
          title: 'Charges and conditions',
          text: 'Make the applicable stay charges and inclusions clear before confirmation. Present the relevant site conditions and record customer agreement and payment status.',
        },
        {
          title: 'Arrival, services and changes',
          text: 'Give visitors the practical arrival and access information and give site teams the confirmed stay details. Manage agreed changes, cancellations and operational communications against the booking.',
        },
      ],
    },
    {
      kind: 'steps',
      title: 'How it works. Step by step.',
      items: [
        {
          title: 'Choose and check',
          text: 'Select the location and stay dates and review the facilities and relevant conditions.',
        },
        {
          title: 'Capture the stay',
          text: 'Record the party, site and equipment requirements and complete the agreed review or booking journey.',
        },
        {
          title: 'Confirm and prepare',
          text: 'Connect charges and payment with the confirmation and communicate arrival instructions.',
        },
        {
          title: 'Support the visit',
          text: 'Keep site teams informed of the booking and manage changes and the completed-stay record.',
        },
      ],
      action: { label: 'Book a demo', href: '/contact.html?solution=venues' },
    },
    { kind: 'platform' },
    {
      kind: 'questions',
      items: [
        {
          question: 'What is Camping in OptimoGov?',
          answer:
            'Camping is part of Venue & Space Management on OptimoGov. Configure camping journeys around the sites and operating rules managed by your authority.',
        },
        {
          question: 'What does OptimoGov manage for Camping?',
          answer:
            'Four areas: a suitable site for the stay; dates, occupancy and availability; charges and conditions; arrival, services and changes.',
        },
        {
          question: 'How does the Camping journey work?',
          answer:
            'Four steps: choose and check; capture the stay; confirm and prepare; support the visit.',
        },
        {
          question: 'Does Camping work with other OptimoGov services?',
          answer:
            'Yes. It runs on the same OptimoGov platform as every other council service, so customer records, payments, reporting and integrations are shared. It can also be used on its own.',
        },
      ],
    },
    moreInArea('venues', '/camping.html'),
  ],
};
