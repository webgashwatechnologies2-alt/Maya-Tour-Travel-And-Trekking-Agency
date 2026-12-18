# Lead email setup

The site exports static pages, so form emails are sent by the PHP endpoint at
`/api/lead.php`. The endpoint uses PHPMailer and sends every form submission to
`info@mayatourtravelandtrekkingagency.com` and
`no-replay@mayatourtravelandtrekkingagency.com`. It authenticates as the supplied
Hostinger sender mailbox and uses that mailbox as the From address. PHPMailer
7.5.0 is bundled under `public/vendor/phpmailer`; no Composer install is needed.

## Anti-spam headers added

The endpoint now includes the following headers to reduce spam filtering:

- **Message-ID** — unique ID per email so providers can track it
- **List-Unsubscribe** — one-click unsubscribe URL and mailto address
- **List-Unsubscribe-Post** — supports one-click unsubscribe
- **X-Priority** / **X-MSMail-Priority** — normal priority (3)
- **Precedence** — set to `bulk` for transactional/lead emails
- **Subject line** — prefixed with "Maya Tours:" for brand recognition

## Hostinger setup

1. In Hostinger hPanel, create or confirm the sender mailbox and reset its
   mailbox password if needed. The address provided for this setup was
   `no-replay@mayatourtravelandtrekkingagency.com` (with “replay”). If the
   actual mailbox is `no-reply@...`, update the username in the config example
   to match the real mailbox.
2. Copy `lead-mail-config.example.php` to `lead-mail-config.php` and set
   `smtp_password` to the sender mailbox password. This password is the email
   account password, not the Hostinger account password.
3. Keep `lead-mail-config.php` outside the web root. For a common Hostinger
   layout, place it beside `public_html`, not inside it. The endpoint looks
   two directories above `/api/lead.php` for this file. Never put the real
   password in frontend code or upload the config into `public_html`.
4. Build the site with `npm run build`, then upload the **contents** of `out`
   to `public_html`. Keep the exported `api` and `vendor` directories in place.
5. Ensure PHP is enabled for the domain.

## Critical: DNS records (required to stop spam folder delivery)

These DNS records must be configured in Hostinger hPanel (or your DNS provider)
for `mayatourtravelandtrekkingagency.com`. Without them, emails will likely
continue going to spam.

### SPF record

Add a TXT record at the root domain (`@`):

```
v=spf1 include:_spf.hostinger.com ~all
```

If you send mail from other services too, include them:
```
v=spf1 include:_spf.hostinger.com include:_spf.google.com ~all
```

### DKIM

In Hostinger hPanel:
1. Go to **Emails** → **Authentication** or **DKIM**
2. Enable DKIM for `mayatourtravelandtrekkingagency.com`
3. Copy the generated TXT record value and add it as a DNS TXT record with
   host name `default._domainkey` (or whatever Hostinger specifies)

### DMARC

Add a TXT record with host `_dmarc`:

```
v=DMARC1; p=quarantine; rua=mailto:dmarc-reports@mayatourtravelandtrekkingagency.com; fo=1
```

Start with `p=quarantine` (not `p=reject`) so you can monitor reports before
enforcing stricter policy.

### MX records

Ensure MX records point to Hostinger mail servers so inbound mail works:
```
mx1.hostinger.com  (priority 5)
mx2.hostinger.com  (priority 10)
```

## Testing

1. After DNS changes, wait 1–24 hours for propagation.
2. Fill out the contact form on your website.
3. Check the inbox at `info@mayatourtravelandtrekkingagency.com`.
4. If still in spam, mark the email as "Not spam" and add the sender to
   contacts — this trains the provider's filter.
5. Use a mail-tester service (e.g., mail-tester.com) to check your email
   spam score.

The contact forms show a success message only after the PHP endpoint confirms
the SMTP send. If the sender password or server configuration is missing or
incorrect, the form displays an error instead of reporting success.

The Next.js development server does not execute PHP. Test delivery after
deploying the exported files to a PHP-enabled Hostinger web root with the
private mail config in place.
