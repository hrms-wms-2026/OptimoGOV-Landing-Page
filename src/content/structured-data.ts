import type { PageId } from './page-registry';
import { SITE } from './site';

/** Facts for search engines, as supplied with the approved pages. */
export const STRUCTURED_DATA: Partial<Record<PageId, object>> = {
  home: {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: SITE.name,
    legalName: 'Programus Ltd',
    url: `${SITE.origin}/`,
    logo: `${SITE.origin}/logo.png`,
    email: SITE.email,
    telephone: '+61 3 9015 4566',
    foundingDate: '2004',
    description:
      'OptimoGov is a venue booking and community engagement platform for local government, by Programus Ltd.',
    award: [
      'Event Management Solution of the Year, Corporate LiveWire Innovation & Excellence Awards 2021',
      'Most Innovative Venue & Event Management Solution, Global 100 2021',
      'Best Sport & Leisure Event Software Company, London, Corporate Vision Technology Innovator Awards 2021',
      'Winner, West London Business Awards 2023',
    ],
  },
};
