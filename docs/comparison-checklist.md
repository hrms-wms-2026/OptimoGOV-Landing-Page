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

| Page          | Result                                                                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Accessibility | Main section: no difference in position, size, font or colour at all three widths. Header menus, call-to-action panel, footer and cookie banner are Phase 2. |
| 404           | Same result, same parts left for Phase 2.                                                                                                                    |

## Repeated parts, to build once in Phase 2

Header and menus, mobile menu, region selector, footer, cookie banner, call-to-action panel, service
panel (drawer), video window, FAQ accordion, buttons and form fields.

## Assets

[asset-manifest.json](source/asset-manifest.json) records all 148 supplied files: original path, path
here, size, checksum and the pages that use it. No page refers to a missing file.
