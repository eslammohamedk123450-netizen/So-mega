# So Mega control panel and account API

Cloudflare Pages project `somega`: the public landing, privacy, terms and 404
pages, the `/api/v1/config` and `/api/v1/device` endpoints, and the admin panel
at an unguessable path, all backed by a D1 database.

## What is here

- `public/` — static pages served by Pages.
- `functions/api/v1/` — the two public endpoints the app reads. The Worker never
  validates a licence and never decrypts the signing key.
- `functions/panel/` — the panel page and its JSON API.
- `panel-src/panel.html` — the panel shell source. Edit this, then run
  `node scripts/build-panel.mjs` to regenerate `functions/_lib/panel-html.js`.
- `schema.sql`, `schema-security.sql` — D1 schema. Apply with
  `npx wrangler d1 execute somega --remote --file=...`.

## Panel sign-in

Email, password, then a verification number the owner chooses (6 to 12 digits,
stored only as a PBKDF2-SHA256 verifier). Five wrong numbers lock the account and
the IP for 15 minutes. Sessions are HttpOnly, Secure, SameSite=Strict cookies.

First run needs a one-time setup secret in the link: `?setup=<secret>`. Only its
SHA-256 is stored in `panel_setup_token`, and once used the create-account route
answers 404 like any unknown path.

At setup the owner is shown a master reset key once, with a download. Reset is
email + password + master reset key, and it sets a new number and a new password
and issues a fresh master reset key.

## Recovery procedures

### Owner still has the master reset key
Open the panel link, choose "نسيت الرقم؟", enter the email, password and the
master reset key, then set a new number and a new password. The old key stops
working and a new one is shown once.

### Owner has lost the number and the master reset key
This is a manual, server-side reset by whoever runs the Cloudflare account.

1. Clear the account rows in D1:
   `npx wrangler d1 execute somega --remote --command "DELETE FROM panel_auth; DELETE FROM panel_pin; DELETE FROM panel_sessions; DELETE FROM panel_lockouts; DELETE FROM panel_challenges;"`
2. Issue a fresh setup secret and store only its hash:
   `SECRET=$(openssl rand -base64 24)`
   `HASH=$(printf '%s' "$SECRET" | sha256sum | cut -d' ' -f1)`
   `npx wrangler d1 execute somega --remote --command "INSERT INTO panel_setup_token (id, token_hash, created_at, used_at) VALUES (1, '$HASH', strftime('%Y-%m-%dT%H:%M:%fZ','now'), NULL) ON CONFLICT(id) DO UPDATE SET token_hash='$HASH', used_at=NULL"`
3. Send the owner `https://somega.suly.cloud/panel/<ADMIN_SLUG>?setup=$SECRET`.

The owner re-runs setup with a new email and password. The signing key row is
left in place: the owner restores signing by re-uploading the encrypted backup
file saved at first setup. Without that file the old licence codes cannot be
re-signed, so the backup file is the one thing that must be kept.

### Signing key notes
The licence signing key is an ECDSA P-256 key for licence codes only. It is
generated in the browser, encrypted there under a key derived from the owner's
password, and only the ciphertext is stored. It is not, and must never become,
the APK package-signing key.
