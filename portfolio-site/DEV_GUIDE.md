# Portfolio source guide

## Files and publishing

- `index.html` contains the page markup, styles, and browser behavior.
- `content.json` supplies the profile, projects, timeline, skills, page labels,
  contact details, and assistant facts.
- `assets/me.png` is the profile portrait.
- `icons/` contains the SVG glyphs and local skill logos used by the page.

Run `npm test` and `npm run build` from the repository root. The build copies
only the files needed by the static site, synchronizes the embedded JSON
fallback, and generates `cv.pdf` from the same content data. Preview the
generated `build/` directory using a local static HTTP server.

The chat and guestbook use optional Claude Artifact runtime APIs. GitHub Pages
does not provide those APIs, so those features show their unavailable states
there; the rest of the site works as a static page.

## Design and content

Keep the warm charcoal-and-amber palette, grain and vignette, Caveat/Inter
typography, responsive layouts, theme toggle, and reduced-motion support.
Text belongs in `content.json`, not hard-coded into page markup. Keep project
facts and assistant facts accurate, and avoid placeholder images or claims.
The portrait uses `assets/me.png`; project visuals are illustrative gradients,
with implementation details in the project case files.
Every skill in `skills.groups` needs a matching `skills.icons` path to a local
SVG under `icons/skills/`.

The SVG icons come from a Life Is Strange glyph pack. The pack's code is MIT
licensed, but Life Is Strange is a Square Enix trademark.
Technology logos are sourced from Simple Icons (CC0) and Devicon (MIT); their
license details are included with the skill SVGs. Brand marks remain property
of their respective owners.
