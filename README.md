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
static HTTP server. The optional chat and guestbook require the original
Artifact runtime; on GitHub Pages, the page displays their unavailable states
without affecting the rest of the portfolio.
