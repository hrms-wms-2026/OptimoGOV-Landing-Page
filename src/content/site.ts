/** Public facts used across the site. Nothing here is secret. */
export const SITE = {
  name: 'OptimoGov',
  origin: 'https://optimogov.com',
  email: 'enquiry@optimogov.com',
  /** GA4 measurement id, such as G-XXXXXXX. Analytics stay off while it is empty. */
  analyticsId: '' as string,
  shareImage: { url: 'https://optimogov.com/og-image.jpg', width: 1200, height: 630 },
} as const;
