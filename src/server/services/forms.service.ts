import type { EmailService } from '../mail/email.service';
import { demoEmail } from '../mail/templates/demo.template';
import { enquiryEmail } from '../mail/templates/enquiry.template';
import { healthCheckEmail } from '../mail/templates/health-check.template';
import type { FormEmail } from '../mail/templates/layout';
import type { FormName, FormPayloads } from '../validators/forms.validator';

const TEMPLATES: {
  readonly [Form in FormName]: (payload: FormPayloads[Form], sentAt: Date) => FormEmail;
} = { demo: demoEmail, enquiry: enquiryEmail, 'health-check': healthCheckEmail };

/** Turns a checked form into its email and sends it, once. */
export class FormsService {
  private readonly emails: EmailService;

  constructor(emails: EmailService) {
    this.emails = emails;
  }

  submit<Form extends FormName>(
    form: Form,
    payload: FormPayloads[Form],
    requestId: string,
  ): Promise<void> {
    return this.emails.send(TEMPLATES[form](payload, new Date()), requestId);
  }
}
