export const REGIONS = [
  {
    id: 'au',
    code: 'AU',
    label: 'AU/NZ',
    name: 'Australia & New Zealand',
    language: 'English (Australia)',
    locale: 'en-AU',
    phone: { text: '+61 3 9015 4566', link: 'tel:+61390154566' },
  },
  {
    id: 'uk',
    code: 'UK',
    label: 'UK/IRE',
    name: 'United Kingdom & Ireland',
    language: 'English (UK)',
    locale: 'en-GB',
    phone: { text: '+44 (0) 208 875 1616', link: 'tel:+442088751616' },
  },
  {
    id: 'us',
    code: 'US',
    label: 'US',
    name: 'United States',
    language: 'English (US)',
    locale: 'en-US',
    phone: null,
  },
  {
    id: 'ca',
    code: 'CA',
    label: 'CA',
    name: 'Canada',
    language: 'English (Canada)',
    locale: 'en-CA',
    phone: null,
  },
] as const;

export type Region = (typeof REGIONS)[number];
export type RegionId = Region['id'];

/** The site is written, and prerendered, in this region's wording. */
export const DEFAULT_REGION: Region = REGIONS[0];
