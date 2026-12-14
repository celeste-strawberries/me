# Portfolio site: developer guide

This folder is the portfolio site. Keep the visual language described here so the
site still looks like the original when someone edits the content or the code.

## Files

- `index.html`: the whole site (CSS, JS and markup in one file). Layout, theme,
  animations and behaviour live here.
- `content.json`: every piece of visible text, the case files, timeline, skills,
  frames, guestbook labels, contact details and the chat assistant's prompts and
  facts. Edit this file to change content. You should not need to touch
  `index.html` for copy changes.
- `icons/*.svg`: Life is Strange style glyphs, used as CSS masks (see below).

## Running it

The page loads `content.json` with `fetch()`, so it must be served over HTTP.
Opening `index.html` directly from disk (`file://`) will show the load error.

    cd portfolio-site
    python3 -m http.server 8000

Then open http://localhost:8000.

The chat bubble, the guestbook and the "Ask Claude" features need the Claude
artifact runtime. Outside it they show their "not available" messages, which is
expected. Those parts can only be tested when the page is published.

## Visual language: keep this

The theme is a photograph, inspired by Life is Strange. Keep these traits in any
new section or change:

- **Warm, dark-first palette.** Dark charcoal ground, cream text, amber accent.
  Light mode is the same warm paper look, not a cold white.
- **Film texture.** A fixed grain layer and a vignette sit over every page. Do not
  remove them to "clean up" the look.
- **Polaroids.** Photos sit in white-bordered frames, slightly rotated, with a
  handwritten caption. Photos "develop" in on page entry (grayscale to colour).
- **Tape and sticky notes.** Labels on skill tags, a yellow sticky note in the
  About section, and paper notes in the guestbook. Use these for small annotations,
  not for body text.
- **Handwriting for emphasis.** Headings, captions and notes use Caveat. Body and
  UI text use Inter. Do not add a third typeface.
- **Glyph icons.** Life is Strange icons are used as masks, so they take the
  current text colour. Use the `.lis` class with an `i-<name>` class and an optional
  `--s` size, for example `<span class="lis i-camera" style="--s:24px"></span>`.
  Available names: butterfly, camera, polaroid, rewind, sablier, lighthouse,
  bubble, eye, justice, key. A new icon needs a matching `.i-<name>` rule that
  points at its SVG in `icons/`.
- **Time-based motion.** Page changes "burn" (a bright flash), letters of the name
  drop in one by one, the timeline draws down, and "Rewind the tape" replays the
  entrance animations from the top. Keep motion slow and purposeful, and keep the
  `prefers-reduced-motion` block working.
- **Rewind the tape.** The footer button scrolls to the top, replays entrance
  animations and jitters the page. It is the site's signature moment. Keep it.

## Theme and colour tokens

All colours come from CSS custom properties on `:root`. Never hard-code a colour
in a component. Set a token instead.

The token set is `--bg`, `--bg-2`, `--fg`, `--muted`, `--accent`, `--on-accent`,
`--teal`, `--rust`, `--line`, `--header-bg`, `--field-bg`, `--vignette`,
`--grain-opacity`, `--glow`, `--tape-a/b/c`, `--paper`, `--ink`, `--ink-2`,
`--sticky`, `--sticky-ink`, `--sticky-ink-2`.

Each token is defined in four places, and all four must agree when you change it:

1. `:root` (default light values)
2. `@media (prefers-color-scheme: light)` under `:root:not([data-theme="dark"])`
3. `:root[data-theme="light"]`
4. `:root[data-theme="dark"]` (dark values)

The theme toggle in the header sets `data-theme` and remembers the choice in
`localStorage`. If you add a token, add it to all four blocks.

## Content file: `content.json`

Top-level keys map to page sections:

| Key | What it controls |
|---|---|
| `site` | Name, nav links, theme labels, footer text, rewind label, chat button label |
| `home` | Hero (name, role, buttons, note, portrait), About, stats, principles |
| `work` | Section text, `labels` for case file headings, and `cases` (6 items) |
| `experience` | Timeline steps: `when`, `title`, `org`, `bullets`, `choice` |
| `skills` | Skill groups with an icon and tags |
| `frames` | Section text and frame `items` (caption and gradient) |
| `guestbook` | Form labels, status messages and empty-state text |
| `contact` | Email, copy button labels, note card text |
| `assistant` | Chat name, chips, messages, `rules` and `factsIntro` |

Rules when editing:

- Keep the same keys. Renaming a key breaks the page silently for that section.
- A `case` needs `id`, `cardTitle`, `icon`, `art`, `title`, `summary`, `tags`,
  `stamp`, `sub`, `problem`, `approach` (array), `result`, `stack`, `different`.
- `art` and `portrait.art` are CSS `linear-gradient(...)` values used as stand-ins
  for photos. Replace them with real images later (see below).
- `assistant.factsIntro` is what Claude answers from. Keep it accurate. Claude
  must not invent facts beyond it.
- The `work.labels.askPrompt` string contains `{title}`. Keep that placeholder.
- Text is plain. Do not put HTML in it. The page sets text with `textContent`.

## Replacing placeholders with real photos

Each photo slot uses a CSS gradient in `--art` or `--f`. To use a real photograph:

1. Put the image in the folder, for example `photos/harbour.jpg`.
2. In `index.html`, the `.photo` and `.frame` rules use `background: var(--art)`
   or `var(--f)`. Change the value to `url("photos/harbour.jpg") center/cover`.
   Or add an `img` option to `content.json` and render it.
3. Keep the aspect ratios (4:5 for polaroids, 3:2 for frames). The grain and
   vignette overlays stay on top, so the photo keeps its film look.

## Publishing

The site is published as an Artifact, and the page's runtime capabilities are set
at publish time:

- `db`: shared guestbook. Rules: `guestbook` is readable by viewers and writable
  only by the owner. `guestbook/{self}` lets each signed-in visitor write their own
  note, with `interact` level.
- `user`: identifies the viewer, so their note can be found and updated.
- `sample`: lets the chat ask Claude on the viewer's own usage.

Publish with `index.html` as the main file, and include `content.json` and the
`icons/` folder in the files map. A page missing `content.json` shows the load
error. A page missing an icon shows nothing in that spot, not an error.

## Checklist before shipping a change

- [ ] Text edits made in `content.json`, not hard-coded in `index.html`.
- [ ] Grain, vignette and the Caveat/Inter pairing still present.
- [ ] Icons still tinted by `currentColor`, not coloured in the SVG.
- [ ] Light and dark both checked. Use the header toggle.
- [ ] Phone width checked at about 400px. No horizontal scroll.
- [ ] "Rewind the tape" still replays animations.
- [ ] `prefers-reduced-motion` still disables the motion.

## Licensing note

The icons come from the Life is Strange glyph pack. The pack's code is MIT
licensed, but Life is Strange is a Square Enix trademark. Check the rights before
using the site commercially or publishing it widely, and replace the icons if you
need to.
