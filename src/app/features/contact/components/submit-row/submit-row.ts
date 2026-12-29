import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { FormFailure } from '../../../../shared/forms/form-failure/form-failure';
import type { Submission } from '../../../../shared/forms/submission';
import { Icon } from '../../../../shared/ui/icon/icon';

/** Failure message and send button at the end of both contact forms. */
@Component({
  selector: 'app-submit-row',
  imports: [FormFailure, Icon],
  template: `
    <app-form-failure [reason]="submission().failure()" />
    <div>
      <button class="btn btn-primary" type="submit" [disabled]="submission().sending()">
        {{ label() }} <svg appIcon="arrow-right"></svg>
      </button>
      <small>We use these details only to respond to your request.</small>
    </div>
  `,
  styleUrl: './submit-row.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SubmitRow {
  readonly label = input.required<string>();
  readonly submission = input.required<Submission>();
}
