import type { Href } from '../page-content.types';
import { SERVICE_AREAS, ServiceArea, ServiceAreaId } from './service-areas';

interface Extra {
  readonly jumpLabel: string;
  readonly photo: string;
  /** Only where this page says more than the panel on the home page. */
  readonly intro?: string;
}

const EXTRAS: Record<ServiceAreaId, Extra> = {
  venues: {
    jumpLabel: 'Venues',
    photo: 'venue-space-management-2',
    intro:
      'Casual, seasonal and internal bookings for every space your community uses, from the local hall to the oval.',
  },
  events: { jumpLabel: 'Events', photo: 'event-management' },
  tickets: {
    jumpLabel: 'Ticketing',
    photo: 'ticketing-courses-classes',
    intro:
      'Sell seats for shows, and take registrations for courses and classes that run over several sessions.',
  },
  permits: { jumpLabel: 'Permits', photo: 'planning-approvals-permits' },
  schools: {
    jumpLabel: 'Schools',
    photo: 'schools-education',
    intro:
      'Manage spaces across several schools from one place, share them with the community and run school events.',
  },
  iconic: {
    jumpLabel: 'Iconic venues',
    photo: 'iconic-venues',
    intro:
      'More than venue hire: hospitality, membership, ticketing and experiences for your landmark venue, in one place.',
  },
  waste: {
    jumpLabel: 'Waste',
    photo: 'waste-management',
    intro: 'Residents book bulky and bin collections online, and your team schedules the pickups.',
  },
  cemetery: { jumpLabel: 'Cemeteries', photo: 'cemetery-management' },
  appts: {
    jumpLabel: 'Appointments',
    photo: 'staff-appointments',
    intro:
      'Residents book advice sessions and services with your staff, online, by phone or in person.',
  },
};

/** Leisure centres come second here, and last in the panel on the home page. */
function inPageOrder(area: ServiceArea): ServiceArea['solutions'] {
  const [first, ...rest] = area.solutions;
  return area.id === 'venues' ? [first, ...rest.slice(-1), ...rest.slice(0, -1)] : area.solutions;
}

/** The service areas as the Solutions page shows them. Every solution is a link here. */
export const SOLUTIONS_PAGE_AREAS = SERVICE_AREAS.map((area) => {
  const { jumpLabel, photo, intro } = EXTRAS[area.id];
  return {
    ...area,
    jumpLabel,
    intro: intro ?? area.intro,
    photo: `/assets/images/photos/${photo}.webp`,
    demo: `/contact.html?solution=${area.id}` satisfies Href,
    flipped: ['events', 'permits', 'iconic', 'cemetery'].includes(area.id),
    detailed: area.solutions.some((item) => item.description),
    solutions: inPageOrder(area).map((item) => ({ ...item, path: item.path ?? area.path })),
  };
});
