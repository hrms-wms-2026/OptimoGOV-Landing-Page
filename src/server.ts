import {
  AngularNodeAppEngine,
  createNodeRequestHandler,
  isMainModule,
  writeResponseToNodeResponse,
} from '@angular/ssr/node';
import type { RequestHandler } from 'express';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { ROUTED_PAGES } from './content/page-registry';
import { REDIRECTS } from './content/redirects';
import { createApp } from './server/app';
import { type ServerConfig, readConfig } from './server/config/env';
import { MailError, SmtpEmailService, createEmailService } from './server/mail/email.service';
import { Logger } from './server/observability/logger';
import { Metrics } from './server/observability/metrics';

const isServer = isMainModule(import.meta.url) || Boolean(process.env['pm_id']);
const releaseFile = join(import.meta.dirname, '../release.txt');
if (isServer && existsSync('.env')) {
  // Values the host has already set win over the file.
  process.loadEnvFile('.env');
}

const config = startConfig();
const logger = new Logger({
  environment: config.production ? 'production' : 'development',
  release: config.release,
});
const metrics = new Metrics();
const emails = createEmailService(config.mail);
const angular = new AngularNodeAppEngine({ allowedHosts: config.allowedHosts });
const livePaths = new Set<string>(
  ROUTED_PAGES.filter((page) => page.id !== 'not-found').map((page) => page.path),
);

const renderPage: RequestHandler = (request, response, next) => {
  angular
    .handle(request)
    .then((result) => (result ? writeResponseToNodeResponse(result, response) : next()))
    .catch(next);
};

const app = createApp({
  ...config,
  browserDir: join(import.meta.dirname, '../browser'),
  isPage: (path) => livePaths.has(path),
  redirects: REDIRECTS,
  renderPage,
  emails,
  logger,
  metrics,
  secureHeaders: isServer,
});

if (isServer) {
  const server = app.listen(config.port, (error) => {
    if (error) {
      throw error;
    }
    logger.info('server.started', {
      port: config.port,
      mail: config.mail.mode,
      analytics: config.analyticsId ? 'on' : 'off',
    });
    void checkMail();
  });

  setInterval(() => logger.info('metrics', { metrics: metrics.report() }), 60_000).unref();

  // Finish open requests before stopping, so a release does not cut a visitor off. The longest
  // request is a form, which waits up to 15 seconds for the mail server.
  for (const signal of ['SIGTERM', 'SIGINT'] as const) {
    process.once(signal, () => {
      logger.info('server.stopping');
      server.close(() => {
        logger.info('metrics', { metrics: metrics.report() });
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 20_000).unref();
    });
  }
}

/** On a wrong setting, says which one without a page of code around it. */
function startConfig(): ServerConfig {
  try {
    const release = existsSync(releaseFile) ? readFileSync(releaseFile, 'utf8').trim() : '';
    return readConfig({ RELEASE: release, ...process.env });
  } catch (error) {
    if (!isServer) {
      throw error;
    }
    console.error(`The server did not start. ${error instanceof Error ? error.message : ''}`);
    process.exit(1);
  }
}

/** Shows in the log, right after a start, whether forms can be emailed. It sends nothing. */
async function checkMail(): Promise<void> {
  if (!(emails instanceof SmtpEmailService)) {
    logger.warn('mail.not_configured', { mail: config.mail.mode });
    return;
  }
  try {
    await emails.check();
    logger.info('mail.ready');
  } catch (error) {
    if (error instanceof MailError) {
      logger.error('mail.check_failed', {
        outcome: error.outcome,
        providerCode: error.providerCode,
      });
    }
  }
}

/** Used by the Angular CLI while it builds and serves the site. */
export const reqHandler = createNodeRequestHandler(app);
