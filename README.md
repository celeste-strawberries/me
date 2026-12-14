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
API. The guestbook uses Supabase and stays in setup mode until a project is
configured.

## Connecting the guestbook

1. Create a Supabase project and run [`supabase/guestbook.sql`](./supabase/guestbook.sql)
   in its SQL Editor.
2. Copy the project URL and publishable key into `guestbook.supabase.url` and
   `guestbook.supabase.publishableKey` in `portfolio-site/content.json`.
3. Run `npm test` and `npm run build`, then push to publish.

The publishable key is expected to be visible in the static site; row-level
security limits database access. Never put a Supabase secret or service-role key
in the portfolio. Notes are public and post immediately; anonymous authors
cannot edit or delete entries. Because posting is open, a CAPTCHA or server-side
rate limit may be needed if the board attracts spam.
