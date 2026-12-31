# Comparison checklist

The approved design is the handover website (61 HTML files) as updated on 30 December 2026,
when two pages were added: Leisure centre & membership and Membership management.

## Reference screenshots

| Checkpoint            | File                                                                                   | Compared in           |
| --------------------- | -------------------------------------------------------------------------------------- | --------------------- |
| Landing page, desktop | [landing-page-desktop.jpg](reference/screenshots/landing-page-desktop.jpg)             | P2.07 to P2.11        |
| Landing page, phone   | [landing-page-phone.jpg](reference/screenshots/landing-page-phone.jpg)                 | P2.07 to P2.11        |
| Service panel         | [landing-page-service-panel.jpg](reference/screenshots/landing-page-service-panel.jpg) | Phase 2               |
| Platform              | [platform.jpg](reference/screenshots/platform.jpg)                                     | P3.01                 |
| Solutions             | [solutions.jpg](reference/screenshots/solutions.jpg)                                   | P3.02                 |
| Leisure centre        | [leisure-centre-membership.jpg](reference/screenshots/leisure-centre-membership.jpg)   | Update of 30 December |
| Membership            | [membership-management.jpg](reference/screenshots/membership-management.jpg)           | Update of 30 December |
| Book a demo           | [form-book-a-demo.jpg](reference/screenshots/form-book-a-demo.jpg)                     | Phase 4               |
| Enquire               | [form-enquire.jpg](reference/screenshots/form-enquire.jpg)                             | Phase 4               |
| Thank you             | [form-thank-you.jpg](reference/screenshots/form-thank-you.jpg)                         | Phase 4               |
| Health Check          | [health-check.jpg](reference/screenshots/health-check.jpg)                             | Phase 4               |

## For every page

- [ ] Text, headings, links and images match the source file
- [ ] Position, size, font and colour match at 1440, 820 and 390 pixels wide
- [ ] Hover, focus, open and closed states match
- [ ] Works with the keyboard and with reduced motion
- [ ] No sideways scrolling, browser errors or missing files
- [ ] Status in the page registry changed to `migrated`

## Results so far

| Page                                              | Result                                                                                                                                                                                                                           |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home                                              | No difference in the position, size, font or colour of any text, image or icon at 1440, 1180, 1100, 820 and 390 pixels wide. Fewer than 300 pixels of each full-page picture differ.                                             |
| Header and footer states                          | The five menus, phone menu, region list, cookie banner and video window match at desktop and phone widths, and so do the four service panels compared. The behaviour tests cover the other five panels.                          |
| Regions                                           | The wording of the home page in the UK, US and Canada matches the approved page.                                                                                                                                                 |
| Accessibility                                     | Whole page: no difference at 1440 and 390 pixels wide.                                                                                                                                                                           |
| 404                                               | Main section: no difference at 1440, 820 and 390 pixels wide.                                                                                                                                                                    |
| Solution, service area, story and text pages (48) | No difference in the position, size, font or colour of any text, image or icon at 1440, 820 and 390 pixels wide.                                                                                                                 |
| Solutions, privacy                                | No difference at the same three widths.                                                                                                                                                                                          |
| Platform, why, company, resources                 | Position and height match at the same three widths. The small arrows and icons are drawn within 4 pixels of the original width, and the round arrow on the phone company page stays round (it is slightly oval in the original). |
| Contact                                           | No difference in the position, size, font or colour of any text at 1440, 820 and 390 pixels wide, with both forms, the error messages and the thank-you message.                                                                 |
| Health Check                                      | The same, with the services, questions, results and report form. While services are being picked, the count of questions follows the choice, where the original waits for the next step.                                         |
| Health Check report                               | Compared as pictures with four sets of answers. The only difference is the footer line, which is always regular. The original turns it bold on some pages.                                                                       |
| Popups and tabs                                   | The capability windows, story panels, tabs and questions were compared as pictures at 1440 and 390 pixels wide and match.                                                                                                        |

`npm run test:e2e` compares one page of each layout with a stored picture, so a later change to the
shared styles can't alter them unnoticed. Photos are left out of the pictures to keep them small, and
another test checks that every photo loads. To accept an intended change, run
`npx playwright test --update-snapshots` on Linux and look at the new pictures before committing.

## Repeated parts

Look here before building anything new. Each of these exists once, in `src/app/shared` or
`src/app/layout`, and pages change its spacing with CSS custom properties instead of copying it.

| Need                                           | Use                                                          |
| ---------------------------------------------- | ------------------------------------------------------------ |
| Any popup, side panel or video window          | `ui/dialog`, with `look` set to `window`, `side` or `video`  |
| Service area or story details in a side panel  | `ui/detail-panel`                                            |
| Video                                          | `ui/video-modal`                                             |
| Questions and answers                          | `ui/questions`, or `ui/accordion` for the list alone         |
| Ticked list                                    | `ui/check-list`                                              |
| Steps over time                                | `ui/timescale`                                               |
| Certifications                                 | `ui/certification-badges`                                    |
| Closing call to action, Health Check banner    | `ui/cta-panel`, `ui/health-check-banner`                     |
| Wide photo with text                           | `ui/photo-banner`                                            |
| Tabs or a choice of two                        | `appTabList` directive for the arrow keys                    |
| Text box, long text box or list with its error | `forms/field`                                                |
| Sending a form                                 | `forms/submission`, and `forms/form-failure` for the message |
| Buttons, cards, chips, sections, grey bands    | Classes in `src/styles`                                      |
| A page made of standard sections               | `content-page`, with the text in `src/content`               |

## Assets

[asset-manifest.json](source/asset-manifest.json) records all 148 supplied files: original path, path
here, size, checksum and the pages that use it. No page refers to a missing file.
The overview video, the brochure and its cover picture were replaced on 31 December 2026 with newer files
than those in the handover, so running `scripts/extract-handover.ts` on that handover would bring the old ones back.
