import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  computed,
  input,
  viewChild,
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

import { FIELD_LIMITS } from '../../../../shared/data/form-limits';

/** A labelled text box, long text box or list, with its error message. */
@Component({
  selector: 'app-field',
  imports: [ReactiveFormsModule],
  templateUrl: './field.html',
  styleUrl: './field.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Field {
  /** Also the id, so it must be unique on the page. */
  readonly name = input.required<string>();
  readonly label = input.required<string>();
  readonly control = input.required<FormControl<string>>();
  readonly type = input<'text' | 'email' | 'tel' | 'long'>('text');
  /** Turns the field into a list. */
  readonly options = input<readonly string[]>();
  readonly autocomplete = input<string>();
  readonly placeholder = input('');
  /** Shown after the label, such as "(optional)". */
  readonly optional = input<string>();
  readonly error = input('Please fill this in.');
  /** True once the visitor has tried to send the form. */
  readonly checked = input(false, { transform: booleanAttribute });

  protected readonly limit = computed(() => FIELD_LIMITS[this.type()]);
  private readonly box = viewChild.required<ElementRef<HTMLElement>>('box');

  focus(): void {
    this.box().nativeElement.focus();
  }
}

/** Moves to the first field that still needs attention. */
export function focusFirstInvalid(fields: readonly Field[]): void {
  fields.find((field) => field.control().invalid)?.focus();
}
