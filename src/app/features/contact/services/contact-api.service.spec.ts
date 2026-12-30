import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import {
  type FailureReason,
  apiErrorInterceptor,
} from '../../../core/interceptors/api-error.interceptor';
import { Submission } from '../../../shared/forms/submission';
import { ContactApiService } from './contact-api.service';

const enquiry = {
  name: 'Sam Lee',
  email: 'sam@example.gov.au',
  organisation: 'Example Council',
  topic: 'Pricing quote',
  message: 'Please send a quote.',
} as const;

describe('ContactApiService', () => {
  let api: ContactApiService;
  let http: HttpTestingController;

  beforeEach(() => {
    sessionStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([apiErrorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    api = TestBed.inject(ContactApiService);
    http = TestBed.inject(HttpTestingController);
  });

  it('adds where the visitor came from', async () => {
    sessionStorage.setItem('og-src', JSON.stringify({ landingPage: '/why.html', utmSource: 'x' }));
    const submission = new Submission();
    const done = submission.send(api.sendEnquiry(enquiry));
    const { request, flush } = capture(http);
    expect(request).toMatchObject({
      ...enquiry,
      source: { landingPage: '/why.html', utmSource: 'x', siteRegion: 'au' },
    });
    flush({ ok: true, requestId: '1' });
    expect(await done).toBe(true);
  });

  it('sends once, even when asked twice', async () => {
    const submission = new Submission();
    const first = submission.send(api.sendEnquiry(enquiry));
    expect(await submission.send(api.sendEnquiry(enquiry))).toBe(false);
    capture(http).flush({ ok: true, requestId: '1' });
    expect(await first).toBe(true);
  });

  it.each<[number, unknown, FailureReason]>([
    [400, { ok: false, error: { code: 'invalid_input' } }, 'invalid_input'],
    [429, { ok: false, error: { code: 'throttled' } }, 'throttled'],
    [503, { ok: false, error: { code: 'mail_unavailable' } }, 'mail_unavailable'],
    [502, '<html>', 'unexpected_error'],
    [0, null, 'offline'],
  ])('never reports success for status %s', async (status, body, reason) => {
    const submission = new Submission();
    const done = submission.send(api.sendEnquiry(enquiry));
    const call = http.expectOne('/api/forms/enquiry');
    if (status) {
      call.flush(body as object, { status, statusText: 'x' });
    } else {
      call.error(new ProgressEvent('error'));
    }
    expect(await done).toBe(false);
    expect(submission.failure()).toBe(reason);
    expect(submission.sending()).toBe(false);
  });
});

function capture(http: HttpTestingController) {
  const call = http.expectOne('/api/forms/enquiry');
  return { request: call.request.body, flush: (body: object) => call.flush(body) };
}
