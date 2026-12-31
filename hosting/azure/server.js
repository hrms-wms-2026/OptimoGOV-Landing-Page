// Starts the website on Azure App Service, on Linux and on Windows.
// Everything here is a default: a value in the App Service settings, or in .env, wins.
import { subscribe } from 'node:diagnostics_channel';
import { existsSync } from 'node:fs';

process.chdir(import.meta.dirname);
if (existsSync('.env')) {
  process.loadEnvFile('.env');
}

const env = process.env;
// The earlier OptimoGov site on this App Service used these names. They work for this site too.
for (const [name, earlier] of Object.entries({
  SMTP_HOST: 'Email__Smtp__Host',
  SMTP_PORT: 'Email__Smtp__Port',
  SMTP_USER: 'Email__Smtp__Username',
  SMTP_PASS: 'Email__Smtp__Password',
  MAIL_FROM: 'Email__FromAddress',
  MAIL_TO: 'Email__DefaultRecipients__0',
})) {
  // Azure on Windows writes such names with ":" as well.
  const value = env[earlier] || env[earlier.replaceAll('__', ':')];
  if (value) {
    env[name] ||= value;
  }
}
if (env.Email__Smtp__Security === 'SslOnConnect') {
  env.SMTP_SECURE ||= 'true';
}
// Windows hands the port over under this name. It is always the right one there.
if (env.HTTP_PLATFORM_PORT) {
  env.PORT = env.HTTP_PLATFORM_PORT;
}
if (!/^\d+$/.test(env.PORT ?? '')) {
  console.error(`No usable port. PORT is "${env.PORT}".`);
}
env.NODE_ENV ||= 'production';
// Azure's own front end is the one proxy in front of the site.
env.TRUST_PROXY ||= '1';
if (env.WEBSITE_HOSTNAME) {
  // The address that Azure gave the site, such as optimogovsite.azurewebsites.net.
  env.PUBLIC_ORIGIN ||= `https://${env.WEBSITE_HOSTNAME}`;
}

// Azure can write visitors as "address:port", and the port changes. Without the port, the limit on
// forms counts each visitor correctly.
subscribe('http.server.request.start', ({ request }) => {
  const visitors = request.headers['x-forwarded-for'];
  if (visitors) {
    request.headers['x-forwarded-for'] = visitors
      .split(',')
      .map((visitor) =>
        visitor
          .trim()
          .replace(/^(\d+\.\d+\.\d+\.\d+):\d+$/, '$1')
          .replace(/^\[([^\]]+)\](?::\d+)?$/, '$1'),
      )
      .join(', ');
  }
});

// Tells the site that it is being started by another file.
env.pm_id ||= '0';
await import('./dist/optimo-landing/server/server.mjs');
