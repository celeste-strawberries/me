# Ahmed Ridha Lazhari Portfolio

Static, JSON-driven portfolio published with GitHub Pages. The single-file
design is in [`portfolio-site/index.html`](./portfolio-site/index.html), with
editable page content in [`portfolio-site/content.json`](./portfolio-site/content.json).
The user's portrait and icon assets are kept alongside the page source.

## Updating the portfolio

Edit `portfolio-site/content.json` to change the profile, projects, education,
skills, contact details, and visible copy. Project cards are driven by
`work.cases`; the PDF CV is generated from the same JSON whenever the site is
built. Keep its `cv` section and the home-page download button in sync. Each
skill tag also needs an entry in `skills.icons` pointing to a local SVG.

## Build and test

```sh
npm ci
npm test
npm run build
```

The GitHub Actions workflow publishes the generated `build/` directory to
GitHub Pages on pushes to `master`. For a local preview, serve `build/` with a
static HTTP server. Chloe is a local, content-backed guide and needs no model
API. The guestbook is connected to Supabase; its public URL and publishable key
are configured in `portfolio-site/content.json`.

## Guestbook database

The guestbook table and row-level security policies are provisioned in the
connected project. To connect a replacement project, run
[`supabase/guestbook.sql`](./supabase/guestbook.sql), then set its URL and
publishable key in `guestbook.supabase.url` and
`guestbook.supabase.publishableKey` in `portfolio-site/content.json`.

The publishable key is expected to be visible in the static site; row-level
security limits database access. Never put a Supabase secret or service-role key
in the portfolio. Notes are public and post immediately. Signed-in authors can
edit or delete their own notes; the verified owner account can manage any note.
Anonymous authors cannot edit or delete entries. Because posting is open, a
CAPTCHA or server-side rate limit may be needed if the board attracts spam.

### Enabling Google and GitHub sign-in

The guestbook UI supports Google and GitHub OAuth. To enable the providers:

1. In Supabase Authentication settings, enable Google and GitHub and enter
   each provider's client ID and secret. Keep those secrets in Supabase only.
2. Set the Google/GitHub OAuth callback URL to
   `https://kvgfqsjvybgigqfkgcds.supabase.co/auth/v1/callback`.
3. Add `https://celeste-strawberries.github.io/me/` to Supabase's allowed
   redirect URLs (add the local preview URL when testing locally).

Owner controls are granted by database policy only to an OAuth account with a
verified `ahmedridha.lazhari@esprit.tn` address. The browser's owner indicator
does not grant access by itself.
