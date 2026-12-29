# Risk log

## Questions about the approved content

The site is being built as supplied. These need an answer from the content owner.

| #   | Question                                                                                                                                                                                                   | Needed by |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------- |
| C1  | Iconic Venues says both "four specialist solutions" and "Five solutions". Which is right?                                                                                                                  | P3.05     |
| C2  | Resources mentions 10 published results, but there are nine story pages. North Sydney opens inside the page. Is that intended?                                                                             | P3.07     |
| C3  | The old `/terms-of-use/` address has no new page. Where should it go?                                                                                                                                      | P6.02     |
| C4  | Hospitality management has "b2B and B2C sales" in an FAQ answer. Correct it to "B2B"?                                                                                                                      | P3.05     |
| C5  | The Health Check is described as a two-page report, but the PDF can run to three. Change the wording?                                                                                                      | P4.05     |
| C6  | No favicon was supplied. Can we have one?                                                                                                                                                                  | Phase 2   |
| C7  | The home page has region wording that the other pages do not ("hire conditions" becomes "rental conditions"). It is now used on every page, because the others would say "rent conditions". Is that right? | P6.07     |
| C8  | The US and Canada have no phone number. Is that intended?                                                                                                                                                  | P2.04     |
| C9  | The approved design notes the first page, referrer and campaign of a visit in session storage before the cookie question is answered. They are only sent with a form. Is that covered by the privacy page? | P6.07     |

## Risks

| #   | Risk                                                                                                                    | Handling                                                                                                                                                                      |
| --- | ----------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| R1  | The repository is public, and holds client logos, photos and the brochure.                                              | Owner to confirm, or make it private. No credentials are committed.                                                                                                           |
| R2  | Licences are recorded for nine photos only. The rest have no licence on file.                                           | Company to confirm its rights before launch.                                                                                                                                  |
| R3  | The source styles override each other from page to page, so one page can look right while another drifts.               | Compare every page at three widths before it is marked `migrated`.                                                                                                            |
| R4  | The approved design links to `resources.html#video` 118 times, and a script turns that link into a video window.        | Done. Resources opens the video window from that address, and a test covers it.                                                                                               |
| R5  | `<base href="/">` makes a plain `#section` link leave the page.                                                         | Use router fragments. The skip link has its own handling and a test.                                                                                                          |
| R6  | Forms cannot send until SMTP is approved.                                                                               | Built and tested with a test mail server. They answer 503 until the settings are filled in, see [operations](operations.md). A real send to a real mailbox blocks going live. |
| R7  | With no database or queue, a lead can be lost if mail fails.                                                            | Business decision, see [deployment](deployment.md).                                                                                                                           |
| R8  | The media files are large.                                                                                              | Load the video only when asked for (P2.06).                                                                                                                                   |
| R10 | On phones and tablets, footer links are 34 pixels tall. The design meant them to be 44, but a later style cancels that. | Kept as approved. Review in P6.04.                                                                                                                                            |
| R11 | The mail server can accept an email and still not deliver it, for example as spam.                                      | Set up SPF, DKIM and DMARC, and check the mailbox for bounces.                                                                                                                |
| R9  | Hosting, monitoring and recovery decisions are open.                                                                    | Tracked in [deployment](deployment.md). They block going live only.                                                                                                           |
