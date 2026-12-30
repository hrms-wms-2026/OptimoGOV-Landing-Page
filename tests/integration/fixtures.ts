import type { DemoRequest } from '../../src/shared/types/demo.types';
import type { EnquiryRequest } from '../../src/shared/types/enquiry.types';
import type { HealthCheckRequest } from '../../src/shared/types/health-check.types';
import demo from '../fixtures/demo.json' with { type: 'json' };
import enquiry from '../fixtures/enquiry.json' with { type: 'json' };
import healthCheck from '../fixtures/health-check.json' with { type: 'json' };

/** What the browser sends for the three example forms in the handover. */
export const FORMS = {
  demo: demo as DemoRequest,
  enquiry: enquiry as EnquiryRequest,
  'health-check': healthCheck as HealthCheckRequest,
};
