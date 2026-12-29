import { describe, expect, it } from 'vitest';

import { demoEmail } from '../../src/server/mail/templates/demo.template';
import { enquiryEmail } from '../../src/server/mail/templates/enquiry.template';
import { healthCheckEmail } from '../../src/server/mail/templates/health-check.template';
import { FORMS } from './fixtures';

const SENT_AT = new Date('2026-12-29T06:25:06.814Z');

/** The layout comes from the three text files in the handover. */
describe('email templates', () => {
  it('writes a demo request', () => {
    const request = { ...FORMS.demo, notes: 'Line one\nLine two' };
    expect(demoEmail(request, SENT_AT)).toEqual({
      replyTo: 'sam@example.gov.au',
      subject: 'Demo request: Example Council, Australia',
      text: `New demo request

Name:              Sam Lee
Work email:        sam@example.gov.au
Phone:
Organisation:      Example Council
Job title:
Region:            Australia
Wants to see:      Venue & Space Management, Event Management
Notes:             Line one
Line two


Where they came from
Website region:    au
Page:              /contact.html
First page seen:   /contact.html
Referred by:
Campaign:
Sent:              2026-12-29T06:25:06.814Z`,
    });
  });

  it('writes an enquiry', () => {
    expect(enquiryEmail(FORMS.enquiry, SENT_AT)).toEqual({
      replyTo: 'sam@example.gov.au',
      subject: 'Enquiry (Pricing quote): Example Council',
      text: `New enquiry

Name:              Sam Lee
Work email:        sam@example.gov.au
Organisation:      Example Council
Topic:             Pricing quote

Message:
Please send a quote.


Where they came from
Website region:    au
Page:              /contact.html
First page seen:   /contact.html
Referred by:
Campaign:          news / email / spring
Sent:              2026-12-29T06:25:06.814Z`,
    });
  });

  it('writes a Health Check report and works out the score itself', () => {
    const report = FORMS['health-check'];
    const { subject, text } = healthCheckEmail(report);
    expect(subject).toBe('Health Check report: Example Council, score 100/100');
    expect(text).toContain(
      'Score:             100/100 (Leading the way)\nServices:          halls\n',
    );
    // The same answers as in the handover example.
    expect(text).toContain(
      'Answers:\nHow do people find out if a space is free? = They see live availability online | How do people make a booking? = Simple bookings are booked and confirmed online | ',
    );
    expect(text).toMatch(/\n\nWhere they came from\nFirst page seen: {3}\/health-check.html\n/);

    const worse = healthCheckEmail({ ...report, answers: { ...report.answers, avail: 3, pay: 1 } });
    expect(worse.subject).toBe('Health Check report: Example Council, score 81/100');
    expect(worse.text).toContain(
      'Quick wins:\nShow live availability online; Take payment when people book\n',
    );
  });
});
