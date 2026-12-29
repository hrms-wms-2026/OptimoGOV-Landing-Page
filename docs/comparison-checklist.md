# Comparison checklist

The approved design is the handover website (59 HTML files), the same content as
`OptimoGov Ultimate website.html`. The text of all 59 pages was compared between the two and matches.

## Reference screenshots

| Checkpoint            | File                                                                                   | Compared in    |
| --------------------- | -------------------------------------------------------------------------------------- | -------------- |
| Landing page, desktop | [landing-page-desktop.jpg](reference/screenshots/landing-page-desktop.jpg)             | P2.07 to P2.11 |
| Landing page, phone   | [landing-page-phone.jpg](reference/screenshots/landing-page-phone.jpg)                 | P2.07 to P2.11 |
| Service panel         | [landing-page-service-panel.jpg](reference/screenshots/landing-page-service-panel.jpg) | Phase 2        |
| Platform              | [platform.jpg](reference/screenshots/platform.jpg)                                     | P3.01          |
| Solutions             | [solutions.jpg](reference/screenshots/solutions.jpg)                                   | P3.02          |
| Book a demo           | [form-book-a-demo.jpg](reference/screenshots/form-book-a-demo.jpg)                     | Phase 4        |
| Enquire               | [form-enquire.jpg](reference/screenshots/form-enquire.jpg)                             | Phase 4        |
| Thank you             | [form-thank-you.jpg](reference/screenshots/form-thank-you.jpg)                         | Phase 4        |
| Health Check          | [health-check.jpg](reference/screenshots/health-check.jpg)                             | Phase 4        |

## For every page

- [ ] Text, headings, links and images match the source file
- [ ] Position, size, font and colour match at 1440, 820 and 390 pixels wide
- [ ] Hover, focus, open and closed states match
- [ ] Works with the keyboard and with reduced motion
- [ ] No sideways scrolling, browser errors or missing files
- [ ] Status in the page registry changed to `migrated`

## Results so far

| Page                     | Result                                                                                                                                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Home                     | No difference in the position, size, font or colour of any text, image or icon at 1440, 1180, 1100, 820 and 390 pixels wide. Fewer than 300 pixels of each full-page picture differ.                    |
| Header and footer states | The five menus, phone menu, region list, cookie banner and video window match at desktop and phone widths, and so do the four service panels compared. The behaviour tests cover the other five panels. |
| Regions                  | The wording of the home page in the UK, US and Canada matches the approved page.                                                                                                                        |
| Accessibility            | Whole page: no difference at 1440 and 390 pixels wide.                                                                                                                                                  |
| 404                      | Main section: no difference at 1440, 820 and 390 pixels wide.                                                                                                                                           |

`npm run test:e2e` compares home and accessibility with stored pictures, so a later change to the
shared styles can't alter them unnoticed. To accept an intended change, run
`npx playwright test --update-snapshots` on Linux and look at the new pictures before committing.

## Repeated parts

Built once and shared: header and menus, phone menu, region selector, footer, cookie banner,
call-to-action panel, side panel, video window, icons and buttons. The FAQ accordion comes with the
first page that uses it (Phase 3), and form fields come with the forms (Phase 4).

## Assets

[asset-manifest.json](source/asset-manifest.json) records all 148 supplied files: original path, path
here, size, checksum and the pages that use it. No page refers to a missing file.
