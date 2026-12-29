import type { AbstractControl, ValidatorFn } from '@angular/forms';

import { isEmail } from '../../../shared/utils/email';

const text = (control: AbstractControl) => String(control.value ?? '').trim();

/** Like Validators.required, but spaces alone do not count. */
export const filled: ValidatorFn = (control) => (text(control) ? null : { filled: true });

export const email: ValidatorFn = (control) => (isEmail(text(control)) ? null : { email: true });
