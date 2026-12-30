import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

import { ENQUIRY_TOPICS } from '../../../../../shared/data/form-options';
import type { EnquiryTopic } from '../../../../../shared/types/enquiry.types';
import { Field, focusFirstInvalid } from '../../../../shared/forms/field/field';
import { Submission } from '../../../../shared/forms/submission';
import { trimmed } from '../../../../shared/forms/trimmed';
import { email, filled } from '../../../../shared/forms/validators';
import { ContactApiService } from '../../services/contact-api.service';
import { SubmitRow } from '../submit-row/submit-row';

@Component({
  selector: 'app-enquiry-form',
  imports: [Field, ReactiveFormsModule, SubmitRow],
  templateUrl: './enquiry-form.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EnquiryForm {
  /** Topic the visitor came for. They can still change it. */
  readonly topic = input<EnquiryTopic>();
  /** First name, once the message has been accepted. */
  readonly sent = output<string>();

  private readonly api = inject(ContactApiService);
  private readonly fields = viewChildren(Field);

  protected readonly topics = ENQUIRY_TOPICS;
  protected readonly submission = new Submission();
  protected readonly checked = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    name: ['', filled],
    email: ['', email],
    organisation: ['', filled],
    topic: ENQUIRY_TOPICS[0] as string,
    message: ['', filled],
  });

  constructor() {
    effect(() => {
      const topic = this.topic();
      if (topic) {
        this.form.controls.topic.setValue(topic);
      }
    });
  }

  /** Empties the form for another message. */
  startAgain(): void {
    this.form.reset();
    this.checked.set(false);
    this.fields()[0].focus();
  }

  protected async submit(): Promise<void> {
    this.checked.set(this.form.invalid);
    if (this.form.invalid) {
      focusFirstInvalid(this.fields());
      return;
    }
    const details = trimmed(this.form.getRawValue());
    const accepted = await this.submission.send(
      this.api.sendEnquiry({ ...details, topic: details.topic as EnquiryTopic }),
    );
    if (accepted) {
      this.sent.emit(details.name.split(' ')[0]);
    }
  }
}
