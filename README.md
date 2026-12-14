# Ahmed Ridha Lazhari Portfolio

Static, JSON-driven portfolio published with GitHub Pages. The site source is
in [`site/`](./site), and the build creates a ready-to-publish `build/` folder.
The supplied template archive is unpacked in [`portfolio-site/`](./portfolio-site);
the production build uses its icon assets while keeping the verified profile data in `site/content.json`.

## Updating portfolio content

Edit [`site/content.json`](./site/content.json) to update profile information,
projects, education, skills, focus areas, contact links, and visitor-facing
copy. Add or remove project entries in `work.cases`. Project artwork is
created from the gradient values in the JSON; no unrelated project images are
used.

The CV is generated from that same JSON whenever the site is built. Update its
sections and labels in the `cv` object; there is no separate PDF to maintain.

## Build and test

```sh
npm ci
npm test
npm run build
```

The GitHub Actions workflow runs the tests and publishes `build/` to GitHub
Pages on pushes to `master`. For local browser preview, serve the generated
`build/` directory with any static HTTP server.
