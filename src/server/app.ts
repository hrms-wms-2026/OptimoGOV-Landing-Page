import compression from 'compression';
import express, { type Express } from 'express';

import type { EmailService } from './mail/email.service';
import { pageErrorHandler } from './middleware/error-handler';
import { requestId } from './middleware/request-id';
import { requestLog } from './middleware/request-log';
import { securityHeaders } from './middleware/security-headers';
import type { Logger } from './observability/logger';
import type { Metrics } from './observability/metrics';
import { createApiRouter } from './routes/api.routes';
import { type PageRouterOptions, createPageRouter } from './routes/page.routes';
import { FormsService } from './services/forms.service';

export interface AppOptions extends PageRouterOptions {
  readonly emails: EmailService;
  readonly logger: Logger;
  readonly metrics: Metrics;
  /** GA4 measurement id, or empty. */
  readonly analyticsId: string;
  readonly allowedHosts: readonly string[];
  readonly trustProxy: number | readonly string[];
  /** False for "ng serve", whose live reload needs scripts the policy forbids. */
  readonly secureHeaders: boolean;
}

/** Builds the whole server. It knows nothing about Angular, so tests can run it on its own. */
export function createApp(options: AppOptions): Express {
  const { emails, logger, metrics, trustProxy } = options;
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', trustProxy);
  app.use(requestId, requestLog(logger, metrics));
  if (options.secureHeaders) {
    app.use(securityHeaders(options.browserDir, options.analyticsId));
  }
  app.use(compression());
  app.use('/api', createApiRouter({ ...options, forms: new FormsService(emails) }));
  app.use(createPageRouter(options));
  app.use(pageErrorHandler(logger));
  return app;
}
