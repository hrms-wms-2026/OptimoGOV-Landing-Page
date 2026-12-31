# Release and handover

For whoever puts the site online and looks after it. Settings and logs are in
[operations](operations.md), what the host must provide is in [deployment](deployment.md).

## The package

Every push to `main` that passes all checks makes one package, `optimogov-website`, on the GitHub page
of that run. It can also be made for another branch with "Run workflow". It is kept for 30 days, so keep
a copy of each version that goes live.

It holds the pages, the server, `.env.example`, the operations guide and `release.txt` with the commit it
was made from, which the logs repeat. It needs Node 24 and nothing else. Use the same package for the test
environment and for the public site. Only the settings differ.

For the App Service on Azure there is a second package on the same page, `optimogov-website-azure`, with the
same pages and server. How to put it online is in [Azure](azure.md).

## Put a version online

1. Download the package from the run on GitHub and unpack it into a new folder. Keep the folder of the
   version that is online now.
2. Put the settings in place, in `.env` in the new folder or in the secret store of the host.
3. Start `node dist/optimo-landing/server/server.mjs` in the new folder. Check that the log says
   `server.started` with the right `release`, and `mail.ready`.
4. Send visitors to it, then stop the old one with SIGTERM.
5. Clear the HTML in the CDN. Leave the hashed JS and CSS, because pages that are already open still use
   them.
6. From a copy of this repository, run `npm run smoke -- https://optimogov.com`. It checks every page, the
   old addresses, headers, caching and the form routes, and sends no email.
7. Watch the log for 15 minutes, see the alerts in [operations](operations.md).

A visitor who had a page open during the release may ask for a file that is gone. The page then loads the
new version by itself.

## Go back

Start the previous folder again, send visitors to it, clear the HTML in the CDN and run the smoke test.
There is no database, so nothing else has to go back.

## First time only

In a test environment, before the public site:

- [ ] `MAIL_TO` is a test mailbox, and all three forms arrive there with the right sender
- [ ] The smoke test passes through the CDN, and a second request for a script comes from the CDN while
      `/api/health` never does
- [ ] The app cannot be reached around the CDN
- [ ] Forms and search engines are not stopped by the firewall
- [ ] 21 quick forms from one address give 429, and another address still gets through. Otherwise check
      `TRUST_PROXY`
- [ ] Stopping the app, and a wrong SMTP password, both reach the person on call as an alert
- [ ] Going back to the previous version has been done once

Then the go or no-go list in the [quality report](quality-report.md), and on the day:

- [ ] `MAIL_TO` is `enquiry@optimogov.com`, and one agreed test of each form reaches that mailbox
- [ ] `https://optimogov.com` passes the smoke test
- [ ] The new sitemap is registered with the search engines

## When something is wrong

| What                        | Do this                                                                                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| Site down                   | Is `/api/health` answering at the app itself? If yes, look at the CDN or proxy. If no, read the last log lines and restart, or go back   |
| Broken after a release      | Go back first, look for the cause afterwards                                                                                             |
| Forms fail                  | Find `form.not_sent` in the log and its `providerCode` in [operations](operations.md). The pages keep working and show the email address |
| A visitor reports a problem | Ask for the time. Every answer has an `X-Request-Id`, and the log lines and email have the same one                                      |
| "Did my form arrive?"       | Search the log for `form.accepted` at that time, then the mailbox and its spam folder for the request id                                 |
| Flood of forms              | Tighten the limit at the proxy. Status 429 in the log shows the app is already holding some back                                         |

## Regular work

| What                     | How                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------ |
| Change text or a page    | Edit `src/content`, open a pull request, release. Pages are built in advance, so a change needs a release    |
| Change the mail password | Set the new one, restart, check for `mail.ready`, then remove the old one at the provider                    |
| Turn on analytics        | Set `GA_MEASUREMENT_ID` and restart, see [operations](operations.md#turn-on-analytics)                       |
| Add an old address       | Add it to `src/content/redirects.ts` and release                                                             |
| Update packages          | Once a month: `npm outdated` and `npm audit`, update, let the checks run, release                            |
| Run more than one copy   | Start the same package again behind the load balancer, and set a shared limit on `/api/forms/*` at the proxy |

## Still to be named

Hosting, monitoring, the enquiry mailbox and the on-call contact have no owner yet, see
[deployment](deployment.md#decisions-and-owners).
