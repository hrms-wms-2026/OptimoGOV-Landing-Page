export type SiteRegion = 'au' | 'uk' | 'us' | 'ca';

/** Where a visitor came from. Every value is untrusted and is bounded by the server. */
export interface LeadSource {
  readonly page: string;
  readonly siteRegion: SiteRegion;
  readonly landingPage?: string;
  readonly referrer?: string;
  readonly utmSource?: string;
  readonly utmMedium?: string;
  readonly utmCampaign?: string;
}
