/**
 * Starter redirects from the current website, as supplied in redirects.csv.
 * The server applies them as permanent redirects in task P6.02, once their targets exist.
 *
 * Keep this file free of imports: build scripts load it directly with Node.
 */
export interface Redirect {
  readonly from: string;
  /** null: the handover names no new page, so a decision is still needed. */
  readonly to: string | null;
}

export const REDIRECTS: readonly Redirect[] = [
  { from: '/venue-management-software/', to: '/community-venues.html' },
  { from: '/sports-facility-management-software/', to: '/seasonal-sports.html' },
  { from: '/parks-and-recreation-software/', to: '/parks-open-spaces.html' },
  { from: '/event-ticketing-software/', to: '/event-ticketing.html' },
  { from: '/course-booking-system/', to: '/courses-classes.html' },
  { from: '/library-scheduling-software/', to: '/library-rooms.html' },
  { from: '/watercraft-booking-system/', to: '/watercraft-storage.html' },
  { from: '/waste-booking-system/', to: '/bulky-waste.html' },
  { from: '/all-in-one-booking-management-councils/', to: '/platform.html' },
  { from: '/company/', to: '/company.html' },
  { from: '/local-government-software-partner/', to: '/partners-ambassadors.html' },
  { from: '/north-america/', to: '/' },
  { from: '/secure-reliable-hosting-local-government/', to: '/security.html' },
  { from: '/gdpr-privacy/', to: '/privacy.html' },
  { from: '/government-saas-implementation-experts/', to: '/implementation.html' },
  { from: '/24-7-support-local-government-software/', to: '/support.html' },
  { from: '/seamless-integration-local-government-software/', to: '/integrations.html' },
  { from: '/blog/', to: '/resources.html' },
  { from: '/contact-us/', to: '/contact.html' },
  { from: '/terms-of-use/', to: null },
];
