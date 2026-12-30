import { describe, expect, it } from 'vitest';

import { FORM_NAMES, parseForm } from '../../src/server/validators/forms.validator';
import { FORMS } from './fixtures';

const problems = (form: keyof typeof FORMS, change: object) => {
  const result = parseForm(form, { ...FORMS[form], ...change });
  return result.ok ? {} : result.fields;
};

describe('form validation', () => {
  it.each(FORM_NAMES)('accepts the %s example', (form) => {
    expect(parseForm(form, FORMS[form])).toMatchObject({ ok: true, payload: FORMS[form] });
  });

  it('tidies text', () => {
    const body = { ...FORMS.enquiry, name: '  Sam\tLee ', message: 'One\r\nTwo\n' };
    expect(parseForm('enquiry', body)).toMatchObject({
      payload: { name: 'Sam Lee', message: 'One\nTwo' },
    });
  });

  it.each([null, undefined, 'text', [], 3])('refuses %o as a form', (body) => {
    expect(parseForm('demo', body)).toEqual({ ok: false, fields: { form: 'This is not valid.' } });
  });

  it.each([
    ['nothing', ''],
    ['only spaces', '  '],
    ['a number', 7],
    ['a missing value', undefined],
  ])('asks for a name when it is %s', (_name, firstName) => {
    expect(problems('demo', { firstName })).toEqual({ firstName: 'Please fill this in.' });
  });

  it('refuses text that is too long', () => {
    expect(problems('demo', { organisation: 'x'.repeat(161) })).toHaveProperty('organisation');
    expect(problems('enquiry', { message: 'x'.repeat(5001) })).toHaveProperty('message');
  });

  it.each(['Council\r\nBcc: other@example.com', 'Council\nX: y', 'Council\u2028x', 'a\u0000b'])(
    'refuses %j in a field that goes into the subject',
    (organisation) => {
      expect(problems('demo', { organisation })).toHaveProperty('organisation');
    },
  );

  it.each([
    'sam',
    'sam@example',
    'a@example.gov.au, b@example.com',
    'Sam <sam@example.gov.au>',
    'sam@example.gov.au\r\nBcc: other@example.com',
  ])('refuses %j as an email address', (email) => {
    expect(problems('demo', { email })).toHaveProperty('email');
  });

  it('refuses choices that are not in the list', () => {
    expect(problems('demo', { region: 'Mars' })).toHaveProperty('region');
    expect(problems('demo', { solutions: ['Other'] })).toHaveProperty('solutions');
    expect(problems('enquiry', { topic: 'Other' })).toHaveProperty('topic');
  });

  it.each([{ to: 'other@example.com' }, { subject: 'Hi' }, { score: 100 }, { from: 'x' }])(
    'refuses a form with %o, and does not repeat it',
    (extra) => {
      expect(problems('health-check', extra)).toEqual({ form: 'This is not valid.' });
    },
  );

  it('keeps a lead whose campaign details are too long or odd', () => {
    const source = { ...FORMS.demo.source, utmSource: `a\nb${'x'.repeat(900)}` };
    const result = parseForm('demo', { ...FORMS.demo, source });
    expect(result.ok && result.payload.source.utmSource).toMatch(/^a bx{297}$/);
  });
});

describe('Health Check validation', () => {
  const { answers } = FORMS['health-check'];
  const { halls, ...withoutHalls } = answers;

  it('takes work email addresses only', () => {
    expect(problems('health-check', { email: 'sam@gmail.com' })).toEqual({
      email: 'Please use your work email address.',
    });
  });

  it.each([
    ['a missing answer', { answers: withoutHalls }],
    ['an answer to a question that was not asked', { answers: { ...answers, sport: 0 } }],
    ['an unknown question', { answers: { ...answers, other: 0 } }],
    ['answers for another service', { services: ['waste'] }],
    ['an answer outside the list', { answers: { ...answers, halls: 4 } }],
    ['an answer that is text', { answers: { ...answers, halls: String(halls) } }],
  ])('refuses %s', (_name, change) => {
    expect(problems('health-check', change)).toHaveProperty('answers');
  });

  it.each([
    ['no service', []],
    ['an unknown service', ['halls', 'other']],
    ['the same service twice', ['halls', 'halls']],
  ])('refuses %s', (_name, services) => {
    expect(problems('health-check', { services })).toHaveProperty('services');
  });
});
