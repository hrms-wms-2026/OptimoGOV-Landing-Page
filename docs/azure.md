# Azure

How to put the website on a **Windows** App Service with FileZilla. The UAT site, `Optimogovsite`, has run
this way since 31 December 2026.

The package `optimogov-website-azure` comes from the GitHub page of a run on `main`, see
[release](release.md#the-package). It brings its own Node, so Azure needs no Node setting. Node updates
therefore arrive with a new package: change `.nvmrc`.

## Put a version online

1. Connect in FileZilla. Host: the FTPS endpoint from the Deployment Center, with `ftps://` in front and
   without `/site/wwwroot`. Port: 990.
2. Open `/site/wwwroot` and download everything in it first. That is the way back.
3. On the first upload, copy everything inside `1-site` to `/site/wwwroot`. The site that is there keeps
   running. For a later version, stop the App Service first, because Windows does not replace files in use.
4. When nothing is left under Failed transfers, upload `2-switch/web.config` and choose Overwrite. The new
   website starts.
5. Open `/api/health`. It must say `{"status":"ok"}`. Then run the smoke test from
   [release](release.md#put-a-version-online). After failed starts, wait a minute before you try again,
   because Windows pauses.

To go back, upload the files from step 2 again.

## Settings

Under Environment variables in Azure. The names in `.env.example` work, and so do those of the earlier
OptimoGov site. If both are filled in, the name in `.env.example` wins.

| Name of the earlier site      | Same as       |
| ----------------------------- | ------------- |
| `Email__Smtp__Host`           | `SMTP_HOST`   |
| `Email__Smtp__Port`           | `SMTP_PORT`   |
| `Email__Smtp__Security`       | `SMTP_SECURE` |
| `Email__Smtp__Username`       | `SMTP_USER`   |
| `Email__Smtp__Password`       | `SMTP_PASS`   |
| `Email__FromAddress`          | `MAIL_FROM`   |
| `Email__DefaultRecipients__0` | `MAIL_TO`     |

Only the first recipient is used. `Email__Smtp__Security` can be `StartTls` or `SslOnConnect`.

`server.js` fills in `NODE_ENV`, `PORT`, `TRUST_PROXY` and `PUBLIC_ORIGIN` from what Azure provides. Set
`PUBLIC_ORIGIN` yourself when the site gets its own domain. It then answers on that domain only.

## If it does not start

The newest `website_...log` in `/LogFiles` names the setting that is wrong. It can only be downloaded once
the site has stopped or restarted.
