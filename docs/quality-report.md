# Quality report

Release candidate of Phase 6, checked on 29 December 2026 against the production build. Everything here ran on
a development machine with a test mail server. Nothing has run on real hosting yet.

## Results

| Check                                                                 | Result                                                                                                                                                                          | Repeated on every push |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------- |
| Pages                                                                 | 58 pages answer 200 with their full text before any script runs. An unknown address answers 404 with the approved page                                                          | Yes                    |
| Titles, descriptions, canonical links, sharing tags, one main heading | Present and right on every page                                                                                                                                                 | Yes                    |
| Links                                                                 | Every link, picture and `#part` on our own site leads somewhere                                                                                                                 | Yes, the build stops   |
| Old addresses                                                         | 19 of 20 move for good to their new page, with the query kept. `/terms-of-use/` has no new page (C3 in the [risk log](risk-log.md))                                             | Yes                    |
| Look                                                                  | Every page compared with the design at 1440, 820 and 390 pixels, see the [checklist](comparison-checklist.md). Pictures of 13 pages, one for each layout, guard against changes | Yes                    |
| Accessibility                                                         | No problems found by axe (WCAG 2.2 A and AA rules) on 59 pages at two sizes, nor in open menus, panels, forms and questions, apart from four approved greys (A1)                | Yes                    |
| Keyboard                                                              | Menus, panels, tabs, region list, forms and Health Check work, and focus comes back                                                                                             | Yes                    |
| Forms and email                                                       | All three forms arrive once at the fixed address, with the approved subject and text. Wrong, missing, extra, oversized and forged input is refused                              | Yes                    |
| Mail failure                                                          | Refused, unreachable, slow and broken-off mail servers never lead to a thank-you. Nothing typed is lost, and the PDF still downloads                                            | Yes                    |
| Privacy                                                               | Logs and counts hold nothing a visitor typed. Analytics are off, and load only after consent when an id is set                                                                  | Yes                    |
| Security                                                              | No server code or settings in the browser files. Content policy active on every page. No known vulnerabilities in the packages                                                  | Yes                    |
| Stopping                                                              | A form on its way when the server is told to stop is still sent and answered. A second copy keeps serving                                                                       | By hand                |

An automatic check finds only part of all accessibility problems. This is not a certificate. A test with a
screen reader and with people who use one is still worth doing.

## Speed

Lighthouse with its slow phone and its desktop profile. LCP is when the largest part shows, and 2.5 seconds
or less is the target. Nothing moves while loading (CLS 0). These are laboratory numbers, not what visitors
measured.

| Page             | Phone score | Phone LCP | Desktop score | Desktop LCP |
| ---------------- | ----------- | --------- | ------------- | ----------- |
| Home             | 98          | 1.1 s     | 100           | 0.6 s       |
| Platform         | 99          | 1.1 s     | 100           | 0.3 s       |
| Community venues | 96          | 2.7 s     | 100           | 0.6 s       |
| Resources        | 100         | 1.1 s     | 97            | 1.3 s       |
| Contact          | 96          | 2.6 s     | 100           | 0.6 s       |
| Health Check     | 90          | 3.5 s     | 99            | 0.9 s       |

Phones now get smaller copies of the main photos, which took the Health Check from 5.9 to 3.5 seconds. Its
start form comes before the photo, so visitors can start well before that. The PDF library and the video load
only when asked for.

## Load

One copy, 50 visitors at once for 10 seconds, on the same machine as the test.

| Address       | Answers a second | Half within | 99% within | Failed |
| ------------- | ---------------- | ----------- | ---------- | ------ |
| Home page     | 1,094            | 44 ms       | 77 ms      | 0      |
| Photo         | 1,045            | 47 ms       | 94 ms      | 0      |
| `/api/health` | 14,375           | 3 ms        | 8 ms       | 0      |

Memory reached 261 MB. This is a starting point, not a promise. No traffic target has been agreed. Forms are held
to 20 in 15 minutes from one address, so mail is the limit there and not the server. With one copy, the site is
down while that copy is. Add a second copy, and a shared limit at the proxy, if that is not acceptable.

## Go or no-go

**No-go today.** The site is ready for a test environment. These block going live, and none can be closed in the
code:

- [ ] Hosting, domain, certificate and CDN or firewall chosen and set up, and the cache and firewall rules in
      [deployment](deployment.md) tested there
- [ ] SMTP credentials filled in, and all three forms received in a real mailbox
- [ ] The business accepts that a form is lost to us if mail is down, although the visitor is told
- [ ] Monitoring connected, a test alert received, and someone named to act on it
- [ ] Expected traffic and number of copies agreed
- [ ] Design, content and legal approval, including the open questions in the [risk log](risk-log.md)

Not blocking: a GA4 id, a favicon, and the greys in A1 if the design owner accepts them.
