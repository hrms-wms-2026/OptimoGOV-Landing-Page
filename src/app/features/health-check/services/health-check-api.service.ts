import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import type { FormAccepted } from '../../../../shared/types/api-response.types';
import type { HealthCheckRequest } from '../../../../shared/types/health-check.types';
import { LeadSourceService } from '../../../core/services/lead-source.service';

@Injectable({ providedIn: 'root' })
export class HealthCheckApiService {
  private readonly http = inject(HttpClient);
  private readonly leadSource = inject(LeadSourceService);

  sendReport(details: Omit<HealthCheckRequest, 'source'>): Observable<FormAccepted> {
    const request: HealthCheckRequest = { ...details, source: this.leadSource.current() };
    return this.http.post<FormAccepted>('/api/forms/health-check', request);
  }
}
