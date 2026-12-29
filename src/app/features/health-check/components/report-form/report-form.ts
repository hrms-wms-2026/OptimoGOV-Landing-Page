import {
  ChangeDetectionStrategy,
  Component,
  OnInit,
  inject,
  input,
  signal,
  viewChildren,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

import { isPersonalEmail } from '../../../../../shared/utils/email';
import type { HealthCheckResult } from '../../../../../shared/utils/health-check-scoring';
import { AnalyticsService } from '../../../../core/services/analytics.service';
import { Field, focusFirstInvalid } from '../../../../shared/forms/field/field';
import { FormFailure } from '../../../../shared/forms/form-failure/form-failure';
import { Submission } from '../../../../shared/forms/submission';
import { trimmed } from '../../../../shared/forms/trimmed';
import { email, filled } from '../../../../shared/forms/validators';
import { Icon } from '../../../../shared/ui/icon/icon';
import { HealthCheckApiService } from '../../services/health-check-api.service';
import { ReportPdfService } from '../../services/report-pdf.service';
import { HealthCheckStore } from '../../state/health-check.store';

/** Takes the visitor's details, downloads the PDF and tells our team. */
@Component({
  selector: 'app-report-form',
  imports: [Field, FormFailure, Icon, ReactiveFormsModule, RouterLink],
  templateUrl: './report-form.html',
  styleUrl: './report-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportForm implements OnInit {
  readonly result = input.required<HealthCheckResult>();
  readonly date = input.required<string>();

  private readonly store = inject(HealthCheckStore);
  private readonly api = inject(HealthCheckApiService);
  private readonly pdf = inject(ReportPdfService);
  private readonly analytics = inject(AnalyticsService);
  private readonly fields = viewChildren(Field);

  protected readonly submission = new Submission();
  protected readonly problem = signal('');
  protected readonly working = signal(false);
  protected readonly downloaded = signal(false);
  protected readonly form = inject(NonNullableFormBuilder).group({
    firstName: ['', filled],
    lastName: ['', filled],
    email: ['', email],
    council: ['', filled],
    jobTitle: '',
  });
  protected readonly agreed = inject(NonNullableFormBuilder).control(false);

  ngOnInit(): void {
    this.form.controls.council.setValue(this.store.council());
  }

  protected async submit(): Promise<void> {
    this.problem.set(this.findProblem());
    if (this.problem()) {
      focusFirstInvalid(this.fields());
      return;
    }
    this.working.set(true);
    // The download never waits for the email, and still works when the email fails.
    void this.tellOurTeam();
    try {
      await this.pdf.download({
        ...trimmed(this.form.getRawValue()),
        date: this.date(),
        result: this.result(),
      });
      this.downloaded.set(true);
      this.analytics.track('health_check_report', { score: this.result().score });
    } catch {
      this.problem.set('Sorry, we could not make your report. Please try again.');
    } finally {
      this.working.set(false);
    }
  }

  protected async tellOurTeam(): Promise<void> {
    await this.submission.send(
      this.api.sendReport({
        ...trimmed(this.form.getRawValue()),
        services: this.store.services(),
        answers: this.store.answers(),
      }),
    );
  }

  private findProblem(): string {
    const { email: address, ...others } = this.form.controls;
    if (Object.values(others).some((control) => control.invalid) || !address.value.trim()) {
      return 'Please add your name, work email and council.';
    }
    if (address.invalid) {
      return 'Please check your email address.';
    }
    if (isPersonalEmail(address.value)) {
      return 'Please use your work email address.';
    }
    return this.agreed.value ? '' : 'Please tick the box so we can send you your report.';
  }
}
