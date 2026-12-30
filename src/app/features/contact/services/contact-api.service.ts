import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import type { Observable } from 'rxjs';

import type { FormAccepted } from '../../../../shared/types/api-response.types';
import type { DemoRequest } from '../../../../shared/types/demo.types';
import type { EnquiryRequest } from '../../../../shared/types/enquiry.types';
import { LeadSourceService } from '../../../core/services/lead-source.service';

@Injectable({ providedIn: 'root' })
export class ContactApiService {
  private readonly http = inject(HttpClient);
  private readonly leadSource = inject(LeadSourceService);

  requestDemo(details: Omit<DemoRequest, 'source'>): Observable<FormAccepted> {
    const request: DemoRequest = { ...details, source: this.leadSource.current() };
    return this.http.post<FormAccepted>('/api/forms/demo', request);
  }

  sendEnquiry(details: Omit<EnquiryRequest, 'source'>): Observable<FormAccepted> {
    const request: EnquiryRequest = { ...details, source: this.leadSource.current() };
    return this.http.post<FormAccepted>('/api/forms/enquiry', request);
  }
}
