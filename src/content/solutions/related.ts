import type { Href, Link, PageSection } from '../page-content.types';
import { SERVICE_AREAS, ServiceAreaId } from './service-areas';

/** The solutions of the areas that have more than one, in catalogue order. */
const SOLUTIONS: Partial<Record<ServiceAreaId, readonly Link[]>> = {
  events: [
    { label: 'Council-run events', href: '/council-events.html' },
    { label: 'Third-party-run events', href: '/third-party-events.html' },
  ],
  iconic: [
    { label: 'Venue & space management', href: '/iconic-venue-hire.html' },
    { label: 'Hospitality management', href: '/hospitality-management.html' },
    { label: 'Membership management', href: '/membership-management.html' },
    { label: 'Ticketing', href: '/iconic-ticketing.html' },
    { label: 'Activities & experiences', href: '/activities-experiences.html' },
  ],
  schools: [
    {
      label: 'Facility and space management for multiple schools',
      href: '/school-facilities.html',
    },
    { label: 'School event management', href: '/school-events.html' },
  ],
  tickets: [
    { label: 'Event ticketing', href: '/event-ticketing.html' },
    { label: 'Courses and classes registration', href: '/courses-classes.html' },
  ],
  venues: [
    { label: 'Community venues', href: '/community-venues.html' },
    {
      label: 'Leisure centre & membership – Learn to Swim',
      href: '/leisure-centre-membership.html',
    },
    { label: 'Casual sports & recreation', href: '/casual-sports.html' },
    { label: 'Seasonal sports allocations', href: '/seasonal-sports.html' },
    { label: 'Internal bookings', href: '/internal-bookings.html' },
    { label: 'Library rooms', href: '/library-rooms.html' },
    { label: 'Parks & open spaces', href: '/parks-open-spaces.html' },
    { label: 'Banners & advertisements', href: '/banners-advertisements.html' },
    { label: 'Railway storage', href: '/railway-storage.html' },
    { label: 'Watercraft & storage', href: '/watercraft-storage.html' },
    { label: 'Camping', href: '/camping.html' },
    { label: 'Permits (site and venue permits)', href: '/planning-approvals-permits.html' },
    { label: 'Performing arts & theatre – venue hire', href: '/theatre-venue-hire.html' },
  ],
  waste: [
    { label: 'Bulky waste collection', href: '/bulky-waste.html' },
    { label: 'General waste collection (bin collection)', href: '/general-waste.html' },
  ],
};

/** Links to the rest of the same service area. */
export function moreInArea(area: ServiceAreaId, current: Href): PageSection {
  const { name, path } = findArea(area);
  return {
    kind: 'related',
    title: `More in ${name}`,
    links: [
      { label: `All of ${name}`, href: path },
      ...(SOLUTIONS[area] ?? []).filter((link) => link.href !== current),
    ],
  };
}

export function otherAreas(area: ServiceAreaId): PageSection {
  return {
    kind: 'related',
    title: 'Other solutions',
    links: SERVICE_AREAS.filter(({ id }) => id !== area).map(({ name, path }) => ({
      label: name,
      href: path,
    })),
  };
}

function findArea(id: ServiceAreaId) {
  const area = SERVICE_AREAS.find((entry) => entry.id === id);
  if (!area) {
    throw new Error(`Unknown service area "${id}".`);
  }
  return area;
}
