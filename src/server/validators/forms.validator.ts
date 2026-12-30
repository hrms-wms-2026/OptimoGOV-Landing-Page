import { z } from 'zod';

import { SERVICE_AREAS } from '../../content/solutions/service-areas';
import { FIELD_LIMITS } from '../../shared/data/form-limits';
import { DEMO_REGIONS, ENQUIRY_TOPICS } from '../../shared/data/form-options';
import { HEALTH_CHECK_SERVICES } from '../../shared/data/health-check-questions';
import type { DemoRequest } from '../../shared/types/demo.types';
import type { EnquiryRequest } from '../../shared/types/enquiry.types';
import type { AnswerIndex, HealthCheckRequest } from '../../shared/types/health-check.types';
import type { LeadSource } from '../../shared/types/lead-source.types';
import { isEmail, isPersonalEmail } from '../../shared/utils/email';
import { questionsFor } from '../../shared/utils/health-check-scoring';

export interface FormPayloads {
  readonly demo: DemoRequest;
  readonly enquiry: EnquiryRequest;
  readonly 'health-check': HealthCheckRequest;
}

export type FormName = keyof FormPayloads;

/** Used for anything the browser form would never send. */
const NOT_VALID = 'This is not valid.';
const FILL_IN = 'Please fill this in.';
const TOO_LONG = 'This is too long.';
const NOT_ALLOWED = 'This has characters we cannot accept.';
const CHOOSE = 'Please choose from the list.';
const EMAIL = 'Please enter a valid email address.';

/** Line breaks are here too, because a line break in a subject could add a mail header. */
const CONTROL = /[\p{Cc}\u2028\u2029\u202a-\u202e\u2066-\u2069]/u;

const optionalText = (max: number) =>
  z
    .string({ error: FILL_IN })
    .transform((value) => value.replaceAll('\t', ' ').trim())
    .refine((value) => value.length <= max, TOO_LONG)
    .refine((value) => !CONTROL.test(value), NOT_ALLOWED);

const text = optionalText(FIELD_LIMITS.text).refine(Boolean, FILL_IN);

const optionalLongText = z
  .string({ error: FILL_IN })
  .transform((value) => value.replace(/\r\n?/g, '\n').trim())
  .refine((value) => value.length <= FIELD_LIMITS.long, TOO_LONG)
  .refine((value) => !CONTROL.test(value.replace(/[\n\t]/g, '')), NOT_ALLOWED);

/** One plain address. A list or a "Name <address>" would let a visitor choose who gets a reply. */
const email = optionalText(FIELD_LIMITS.email).refine(
  (value) => isEmail(value) && !/[<>()[\]\\,;:"]/.test(value),
  EMAIL,
);

/** Nice to know, so it is cut and cleaned. A long campaign name must not cost us a lead. */
const detail = z
  .string()
  .transform((value) => value.replace(new RegExp(CONTROL, 'gu'), ' ').trim().slice(0, 300))
  .optional();

const source: z.ZodType<LeadSource> = z.strictObject({
  page: detail.transform((value) => value ?? ''),
  siteRegion: z.enum(['au', 'uk', 'us', 'ca']),
  landingPage: detail,
  referrer: detail,
  utmSource: detail,
  utmMedium: detail,
  utmCampaign: detail,
});

/** Some of a fixed list, each once. */
const someOf = <T extends string>(options: readonly T[]) =>
  z
    .array(z.enum(options as readonly [T, ...T[]], { error: CHOOSE }), { error: CHOOSE })
    .refine((chosen) => new Set(chosen).size === chosen.length, CHOOSE);

const SCHEMAS: { readonly [Form in FormName]: z.ZodType<FormPayloads[Form]> } = {
  demo: z.strictObject({
    firstName: text,
    lastName: text,
    email,
    phone: optionalText(FIELD_LIMITS.tel).optional(),
    organisation: text,
    jobTitle: optionalText(FIELD_LIMITS.text).optional(),
    region: z.enum(DEMO_REGIONS, { error: CHOOSE }),
    solutions: someOf(SERVICE_AREAS.map(({ name }) => name)),
    notes: optionalLongText.optional(),
    source,
  }),
  enquiry: z.strictObject({
    name: text,
    email,
    organisation: text,
    topic: z.enum(ENQUIRY_TOPICS, { error: CHOOSE }),
    message: optionalLongText.refine(Boolean, FILL_IN),
    source,
  }),
  'health-check': z
    .strictObject({
      firstName: text,
      lastName: text,
      email: email.refine(
        (value) => !isPersonalEmail(value),
        'Please use your work email address.',
      ),
      council: text,
      jobTitle: optionalText(FIELD_LIMITS.text).optional(),
      services: someOf(HEALTH_CHECK_SERVICES.map(({ id }) => id)).refine(
        (chosen) => chosen.length > 0,
        CHOOSE,
      ),
      answers: z.record(z.string(), z.literal([0, 1, 2, 3] satisfies AnswerIndex[])),
      source,
    })
    .refine(
      ({ services, answers }) => {
        const asked = questionsFor(services).map(({ id }) => id);
        return (
          asked.length === Object.keys(answers).length &&
          asked.every((id) => Object.hasOwn(answers, id))
        );
      },
      { path: ['answers'], error: 'Please answer every question for the services you chose.' },
    ),
};

export const FORM_NAMES = Object.keys(SCHEMAS) as readonly FormName[];

/** Field name to message. Holds nothing the visitor typed. */
export type FieldProblems = Readonly<Record<string, string>>;

export type ParsedForm<Form extends FormName> =
  | { readonly ok: true; readonly payload: FormPayloads[Form] }
  | { readonly ok: false; readonly fields: FieldProblems };

export function parseForm<Form extends FormName>(form: Form, body: unknown): ParsedForm<Form> {
  const result = SCHEMAS[form].safeParse(body);
  if (result.success) {
    return { ok: true, payload: result.data };
  }
  const fields: Record<string, string> = {};
  for (const { code, path, message } of result.error.issues) {
    // An unknown field has no path of its own, and its name is not repeated back.
    const field = typeof path[0] === 'string' ? path[0] : 'form';
    const ours = code === 'custom' || message === FILL_IN || message === CHOOSE;
    fields[field] ??= ours ? message : NOT_VALID;
  }
  return { ok: false, fields };
}
