import {
  ChangeDetectionStrategy,
  Component,
  effect,
  inject,
  input,
  linkedSignal,
  output,
  signal,
  viewChildren,
} from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';

import type { RegionId } from '../../../../../content/regions/regions';
import { SERVICE_AREAS } from '../../../../../content/solutions/service-areas';
import { DEMO_REGIONS } from '../../../../../shared/data/form-options';
import type { DemoRegion } from '../../../../../shared/types/demo.types';
import { RegionStore } from '../../../../core/state/region.store';
import { Field, focusFirstInvalid } from '../../../../shared/forms/field/field';
import { Submission } from '../../../../shared/forms/submission';
import { trimmed } from '../../../../shared/forms/trimmed';
import { email, filled } from '../../../../shared/forms/validators';
import { Icon } from '../../../../shared/ui/icon/icon';
import { ContactApiService } from '../../services/contact-api.service';
import { SubmitRow } from '../submit-row/submit-row';

const COUNTRY: Readonly<Record<RegionId, DemoRegion>> = {
  au: 'Australia',
  uk: 'United Kingdom',
  us: 'United States',
  ca: 'Canada',
};

@Component({
  selector: 'app-demo-form',
  imports: [Field, Icon, ReactiveFormsModule, SubmitRow],
  templateUrl: './demo-form.html',
  styleUrl: './demo-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DemoForm {
  /** Id of the service area the visitor came from. */
  readonly solution = input<string>();
  /** First name, once the request has been accepted. */
  readonly sent = output<string>();

  private readonly api = inject(ContactApiService);
  private readonly regions = inject(RegionStore);
  private readonly fields = viewChildren(Field);

  protected readonly countries = DEMO_REGIONS;
  protected readonly areas = SERVICE_AREAS.map(({ name }) => name);
  protected readonly submission = new Submission();
  protected readonly checked = signal(false);
  protected readonly chosen = linkedSignal<readonly string[]>(() =>
    SERVICE_AREAS.filter(({ id }) => id === this.solution()).map(({ name }) => name),
  );

  protected readonly form = inject(NonNullableFormBuilder).group({
    firstName: ['', filled],
    lastName: ['', filled],
    email: ['', email],
    phone: '',
    organisation: ['', filled],
    jobTitle: '',
    region: 'Australia',
    notes: '',
  });

  constructor() {
    // Follows the region menu until the visitor picks a country here.
    effect(() => {
      const country = COUNTRY[this.regions.region().id];
      const { region } = this.form.controls;
      if (region.pristine) {
        region.setValue(country);
      }
    });
  }

  protected toggle(area: string): void {
    this.chosen.update((chosen) =>
      chosen.includes(area) ? chosen.filter((item) => item !== area) : [...chosen, area],
    );
  }

  /** Empties the form for another request. */
  startAgain(): void {
    this.form.reset({ region: COUNTRY[this.regions.region().id] });
    this.chosen.set([]);
    this.checked.set(false);
    this.focus();
  }

  private focus(): void {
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
      this.api.requestDemo({
        ...details,
        region: details.region as DemoRegion,
        // In the order the form lists them.
        solutions: this.areas.filter((area) => this.chosen().includes(area)),
      }),
    );
    if (accepted) {
      this.sent.emit(details.firstName);
    }
  }
}
