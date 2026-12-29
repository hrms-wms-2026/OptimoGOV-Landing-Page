import { regionalText } from './regional-text';

describe('regionalText', () => {
  it('leaves the approved wording alone for Australia', () => {
    expect(regionalText('Council stories', 'au')).toBe('Council stories');
  });

  it.each([
    [
      'uk',
      'Purpose-built for local and state government.',
      'Purpose-built for local and central government.',
    ],
    ['uk', '60+ local governments', '60+ local authorities'],
    ['us', 'Hire the place', 'Rent the space'],
    ['us', 'Free for councils', 'Free for municipalities'],
    ['us', 'Leisure centres and bookings', 'Leisure centers and reservations'],
    ['ca', 'Leisure centres and bookings', 'Leisure centres and bookings'],
    ['ca', 'Enquire', 'Inquire'],
    ['us', 'Fri 18 Dec', 'Fri, Dec 18'],
    ['ca', '18 December 2026', 'December 18, 2026'],
  ] as const)('%s: %s', (region, from, to) => {
    expect(regionalText(from, region)).toBe(to);
  });

  it.each(['Cardinia Shire Council', 'enquiry@optimogov.com', 'Learn to Swim'])(
    'keeps %s as published',
    (text) => {
      expect(regionalText(text, 'us')).toBe(text);
    },
  );
});
