import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  linkedSignal,
  output,
  signal,
  viewChild,
} from '@angular/core';

import { CheckList } from '../../../../shared/ui/check-list/check-list';
import { Icon } from '../../../../shared/ui/icon/icon';

/** Asks for the council's name and starts the Health Check. */
@Component({
  selector: 'app-start-form',
  imports: [CheckList, Icon],
  template: `
    <form novalidate (submit)="$event.preventDefault(); submit()">
      <label class="visually-hidden" for="hcCouncil">Your council</label>
      <input
        #box
        id="hcCouncil"
        type="text"
        autocomplete="organization"
        placeholder="Your council's name"
        aria-required="true"
        aria-describedby="hcErr"
        [attr.aria-invalid]="missing() || null"
        [value]="council()"
        (input)="change(box.value)"
      />
      <button class="btn btn-primary" type="submit">
        Start the Health Check <svg appIcon="arrow-right"></svg>
      </button>
    </form>
    <p class="form-error plain" id="hcErr" role="alert" [hidden]="!missing()">
      Please enter your council's name to start.
    </p>
    <app-check-list [items]="facts" />
  `,
  styleUrl: './start-form.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StartForm {
  /** Name to begin with, from the address. */
  readonly suggested = input('');
  readonly start = output<string>();

  protected readonly facts = [
    'Tailored to your services',
    'See your score straight away',
    'Free PDF report',
  ];
  protected readonly council = linkedSignal(() => this.suggested());
  protected readonly missing = signal(false);
  private readonly box = viewChild.required<ElementRef<HTMLInputElement>>('box');

  /** Shows a message when there is no name yet. */
  submit(): void {
    const council = this.council().trim();
    this.missing.set(!council);
    if (!council) {
      this.box().nativeElement.focus();
      return;
    }
    this.start.emit(council);
  }

  protected change(value: string): void {
    this.council.set(value);
    if (value.trim()) {
      this.missing.set(false);
    }
  }
}
