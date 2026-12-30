import { signal } from '@angular/core';
import { Observable, firstValueFrom } from 'rxjs';

import { ApiFailure, FailureReason } from '../../core/interceptors/api-error.interceptor';

/** One form being sent. A second click while it is on its way does nothing. */
export class Submission {
  private readonly isSending = signal(false);
  private readonly failed = signal<FailureReason | null>(null);

  readonly sending = this.isSending.asReadonly();
  readonly failure = this.failed.asReadonly();

  /** @returns true only when the server has accepted the form */
  async send(request: Observable<unknown>): Promise<boolean> {
    if (this.isSending()) {
      return false;
    }
    this.isSending.set(true);
    this.failed.set(null);
    try {
      await firstValueFrom(request);
      return true;
    } catch (error) {
      this.failed.set(error instanceof ApiFailure ? error.reason : 'unexpected_error');
      return false;
    } finally {
      this.isSending.set(false);
    }
  }
}
