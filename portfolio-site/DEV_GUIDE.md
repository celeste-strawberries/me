# Portfolio source guide

## Files and publishing

- `index.html` contains the page markup, styles, and browser behavior.
- `assistant-engine.js` contains Chloe's local, deterministic answer logic.
- `guestbook-client.js` connects the public guestbook to Supabase REST and auth.
- `content.json` supplies the profile, projects, timeline, skills, page labels,
  contact details, and Chloe's welcome and fallback messages.
- `assets/me.png` is the profile portrait.
- `assets/favicon.png` is the butterfly tab icon.
- `icons/` contains the SVG glyphs and local skill logos used by the page.

Run `npm test` and `npm run build` from the repository root. The build copies
only the files needed by the static site, synchronizes the embedded JSON
fallback, and generates `cv.pdf` from the same content data. Preview the
generated `build/` directory using a local static HTTP server.

Chloe answers from portfolio data using local matching and curated responses;
there is no model API call. The guestbook uses Supabase Auth and REST. Public
read/post and signed-in owner/author editing are protected by row-level
security. Configure OAuth client credentials in Supabase, never in the page;
the provider callback and redirect allowlist are described in the repository
README. The current Supabase project URL and publishable key are configured in
`content.json`, and `supabase/guestbook.sql` documents the complete schema.

## Design and content

Keep the warm charcoal-and-amber palette, grain and vignette, Caveat/Inter
typography, responsive layouts, theme toggle, and reduced-motion support.
Display copy belongs in `content.json`. Keep project facts accurate, and avoid
placeholder images or claims.
The portrait uses `assets/me.png`; project visuals are illustrative gradients,
with implementation details in the project case files.
Every skill in `skills.groups` needs a matching `skills.icons` path to a local
SVG under `icons/skills/`.

The SVG icons come from a Life Is Strange glyph pack. The pack's code is MIT
licensed, but Life Is Strange is a Square Enix trademark.
Technology logos are sourced from Simple Icons (CC0) and Devicon (MIT); their
license details are included with the skill SVGs. Brand marks remain property
of their respective owners.
