import type { LeadSource } from '../../../shared/types/lead-source.types';

/** What a template makes. The server adds the sender and the fixed recipient. */
export interface FormEmail {
  readonly replyTo: string;
  readonly subject: string;
  readonly text: string;
}

/** "Name:              Sam Lee", with the values lined up as in the approved templates. */
export function row(label: string, value = ''): string {
  return `${`${label}:`.padEnd(19)}${value}`.trimEnd();
}

export function firstSeenRows(source: LeadSource): readonly string[] {
  const { utmSource = '', utmMedium = '', utmCampaign = '' } = source;
  const campaign = [utmSource, utmMedium, utmCampaign];
  return [
    row('First page seen', source.landingPage),
    row('Referred by', source.referrer),
    row('Campaign', campaign.some(Boolean) ? campaign.join(' / ') : ''),
  ];
}

export function sourceRows(source: LeadSource, sentAt: Date): readonly string[] {
  return [
    '',
    '',
    'Where they came from',
    row('Website region', source.siteRegion),
    row('Page', source.page),
    ...firstSeenRows(source),
    row('Sent', sentAt.toISOString()),
  ];
}
