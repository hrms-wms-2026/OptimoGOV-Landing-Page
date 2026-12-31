import type { Page } from '../page-registry';

export type ServiceAreaId =
  | 'venues'
  | 'events'
  | 'tickets'
  | 'permits'
  | 'schools'
  | 'iconic'
  | 'waste'
  | 'cemetery'
  | 'appts';

export interface ServiceAreaSolution {
  readonly name: string;
  readonly description?: string;
  /** Left out where the approved design shows plain text. */
  readonly path?: Page['path'];
}

export interface ServiceArea {
  readonly id: ServiceAreaId;
  readonly name: string;
  readonly tagline: string;
  /** Only where the menu uses different wording from the panel. */
  readonly menuTagline?: string;
  /** Line under the card on the home page. */
  readonly summary: string;
  /** Opening sentence of the panel. */
  readonly intro: string;
  readonly path: Page['path'];
  readonly image: string;
  readonly solutions: readonly ServiceAreaSolution[];
}

export const SERVICE_AREAS: readonly ServiceArea[] = [
  {
    id: 'venues',
    name: 'Venue & Space Management',
    tagline: 'Hire the place',
    summary: 'Community venues, sports, library rooms, parks and more',
    intro: 'Every space your community books, from the local hall to the oval.',
    path: '/venue-space-management.html',
    image: '/assets/images/solutions/service-venues.webp',
    solutions: [
      {
        name: 'Community venues',
        path: '/community-venues.html',
      },
      {
        name: 'Casual sports & recreation',
        path: '/casual-sports.html',
      },
      {
        name: 'Seasonal sports allocations',
        path: '/seasonal-sports.html',
      },
      {
        name: 'Internal bookings',
        path: '/internal-bookings.html',
      },
      {
        name: 'Library rooms',
        path: '/library-rooms.html',
      },
      {
        name: 'Parks & open spaces',
        path: '/parks-open-spaces.html',
      },
      {
        name: 'Banners & advertisements',
        path: '/banners-advertisements.html',
      },
      {
        name: 'Railway storage',
        path: '/railway-storage.html',
      },
      {
        name: 'Watercraft & storage',
        path: '/watercraft-storage.html',
      },
      {
        name: 'Camping',
        path: '/camping.html',
      },
      {
        name: 'Permits (site and venue permits)',
        path: '/planning-approvals-permits.html',
      },
      {
        name: 'Performing arts & theatre – venue hire',
        path: '/theatre-venue-hire.html',
      },
      {
        name: 'Leisure centre & membership – Learn to Swim',
        path: '/leisure-centre-membership.html',
      },
    ],
  },
  {
    id: 'events',
    name: 'Event Management',
    tagline: 'Run the event',
    summary: 'Council-run events and events run by other organisers',
    intro: 'Deliver your own events and support the organisers who run theirs.',
    path: '/event-management.html',
    image: '/assets/images/solutions/service-events.webp',
    solutions: [
      {
        name: 'Council-run events',
        description:
          'Your council delivers its own festivals, civic celebrations and community events.',
        path: '/council-events.html',
      },
      {
        name: 'Third-party-run events',
        description: 'The organiser manages and delivers the event.',
        path: '/third-party-events.html',
      },
      {
        name: 'Optional, by agreement with the organiser',
        description:
          'Your council may provide ticketing or registration technology where appropriate, and a technology fee or revenue share may be agreed.',
      },
    ],
  },
  {
    id: 'tickets',
    name: 'Ticketing, Courses & Classes',
    tagline: 'Ticket and register attendees',
    summary: 'Event tickets, courses and class registration',
    intro: 'Sell seats for the show and fill places in classes, with one simple checkout.',
    path: '/ticketing-courses-classes.html',
    image: '/assets/images/solutions/service-tickets.webp',
    solutions: [
      {
        name: 'Event ticketing',
        description: 'Performing arts and theatre, plus other venues.',
        path: '/event-ticketing.html',
      },
      {
        name: 'Courses and classes registration',
        description:
          'Across community venues, parks and open spaces, library rooms and other facilities.',
        path: '/courses-classes.html',
      },
    ],
  },
  {
    id: 'permits',
    name: 'Planning, Approvals & Permits',
    tagline: 'Regulatory applications and licences',
    menuTagline: 'Applications and licences',
    summary: 'Applications, licences, approvals and inspections',
    intro: 'Take applications online and move each one from assessment to approval.',
    path: '/planning-approvals-permits.html',
    image: '/assets/images/solutions/service-permits.webp',
    solutions: [
      {
        name: 'Planning permission and development applications',
      },
      {
        name: 'Alcohol and business licences',
      },
      {
        name: 'Trading and street activity permits',
      },
      {
        name: 'Environmental and other regulatory permits',
      },
      {
        name: 'Application assessment and approvals',
      },
      {
        name: 'Inspections, renewals and compliance',
      },
    ],
  },
  {
    id: 'schools',
    name: 'Schools & Education',
    tagline: 'Spaces and events across schools',
    summary: 'Shared school facilities and school events',
    intro: 'Share school facilities with the community and run school events.',
    path: '/schools-education.html',
    image: '/assets/images/solutions/service-schools.webp',
    solutions: [
      {
        name: 'Facility and space management for multiple schools',
        path: '/school-facilities.html',
      },
      {
        name: 'School event management, with paid and free tickets and seat reservations',
        path: '/school-events.html',
      },
    ],
  },
  {
    id: 'iconic',
    name: 'Iconic Venues',
    tagline: 'Your flagship places, fully run',
    summary: 'Venue hire, hospitality, ticketing and experiences',
    intro: 'Everything a landmark venue needs, in one place.',
    path: '/iconic-venues.html',
    image: '/assets/images/solutions/service-iconic.webp',
    solutions: [
      {
        name: 'Venue & space management',
        path: '/iconic-venue-hire.html',
      },
      {
        name: 'Hospitality management',
        path: '/hospitality-management.html',
      },
      {
        name: 'Membership management',
        path: '/membership-management.html',
      },
      {
        name: 'Ticketing',
        path: '/iconic-ticketing.html',
      },
      {
        name: 'Activities & experiences',
        path: '/activities-experiences.html',
      },
    ],
  },
  {
    id: 'waste',
    name: 'Waste Management',
    tagline: 'Collections made simple',
    summary: 'Bulky waste and general bin collections',
    intro: 'Residents book collections online and your team schedules them.',
    path: '/waste-management.html',
    image: '/assets/images/solutions/service-waste.webp',
    solutions: [
      {
        name: 'Bulky waste collection',
        path: '/bulky-waste.html',
      },
      {
        name: 'General waste collection (bin collection)',
        path: '/general-waste.html',
      },
    ],
  },
  {
    id: 'cemetery',
    name: 'Cemetery Management',
    tagline: 'Handled with care',
    summary: 'Burials, plots, memorials and records',
    intro: 'Respectful, organised records and services for families.',
    path: '/cemetery-management.html',
    image: '/assets/images/solutions/service-cemetery.webp',
    solutions: [
      {
        name: 'Burials and interments',
      },
      {
        name: 'Plot and memorial management',
      },
      {
        name: 'Applications, permits and records',
      },
      {
        name: 'Fees, renewals and reporting',
      },
    ],
  },
  {
    id: 'appts',
    name: 'Staff Appointments',
    tagline: 'Time with your team',
    summary: 'Book time with council staff, in person or online',
    intro: 'Let people book time with your staff, however suits them.',
    path: '/staff-appointments.html',
    image: '/assets/images/solutions/service-appts.webp',
    solutions: [
      {
        name: 'Book and manage staff appointments',
      },
      {
        name: 'Council services and advisory sessions',
      },
      {
        name: 'Multi-channel: online, phone and in person',
      },
      {
        name: 'Reminders, changes and reporting',
      },
    ],
  },
];
