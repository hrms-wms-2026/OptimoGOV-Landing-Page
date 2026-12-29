import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterRenderEffect,
  input,
  viewChild,
} from '@angular/core';

import { SITE } from '../../../../content/site';
import type { FailureReason } from '../../../core/interceptors/api-error.interceptor';

/** Says that a form was not sent, and what to do instead. It takes the focus when it appears. */
@Component({
  selector: 'app-form-failure',
  template: `
    @if (reason(); as reason) {
      <p #message class="form-error" role="alert" tabindex="-1">
        @switch (reason) {
          @case ('throttled') {
            Sorry, there were too many attempts. Please wait a few minutes and try again, or email
          }
          @case ('invalid_input') {
            Sorry, {{ what() }} did not send. Please check your details and try again, or email
          }
          @case ('mail_unconfirmed') {
            Sorry, {{ what() }} may not have reached us. Before you send it again, please check with
          }
          @default {
            Sorry, {{ what() }} did not send. Please try again, or email
          }
        }
        <a [href]="'mailto:' + email">{{ email }}</a>.
      </p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormFailure {
  readonly reason = input.required<FailureReason | null>();
  /** What was being sent. */
  readonly what = input('that');
  protected readonly email = SITE.email;
  private readonly message = viewChild<ElementRef<HTMLElement>>('message');

  constructor() {
    afterRenderEffect(() => this.message()?.nativeElement.focus());
  }
}
