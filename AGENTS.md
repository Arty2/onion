# AGENTS.md

Notes for whoever, human or agent, works on this theme next. Keep it short
and push detail into other docs. `CLAUDE.md` only points here.

## What this is

onion is a Hugo theme. The README documents its features. heracl.es is the
main site using it and vendors it in `themes/onion` as a git subtree.

## What goes where

- **All shared CSS and JavaScript lives here**, never in a site. If a site
  needs something, generalize it into a parameter, mode, class or custom
  property that any site could use, and document it in the README.
- **Nothing here is specific to one site**: no page names, no selectors
  that match a single article.
- **A site's own CSS and JavaScript is for single articles only**, as
  `custom.css` / `custom.js` beside the article's `index.md`, and purely for
  looks or a bit of delight. The article must read fine without it.
- Fix a theme problem here first, then pull it into the site. Don't edit
  the site's `themes/onion`.

## Commands

- `cd exampleSite && hugo server` — preview.
- `cd exampleSite && hugo --gc --minify --printPathWarnings` — the build CI
  runs, on the oldest supported Hugo and the latest. Fix deprecation
  warnings. Failed GitHub fetches are expected offline.
- No Hugo in a cloud session? The GitHub API lookup for releases is often
  refused there, so fetch the release file directly and check it against
  `hugo_<version>_checksums.txt` beside it:
  `https://github.com/gohugoio/hugo/releases/download/v<version>/hugo_extended_<version>_linux-amd64.tar.gz`.

`exampleSite/` is the test bed: show every new feature there.

## How we work

- **Small diffs.** Change the lines the task needs and keep the code's
  existing shape. Read the diff before pushing and cut what doesn't earn
  its place.
- **One topic per pull request**, opened as a draft, with three headings:
  **What**, **Why**, **Verified**. If it needs another one first, base it on
  that branch and say so.
- **Verify in a real browser**: light and dark, wide and phone-sized, without
  JavaScript, and in print where it matters. Say what was not checked.
- **Ask questions interactively.** When a decision is the owner's, use the
  question tool with clear options, the recommended one first, instead of
  a question at the end of a message.
- **Comments explain why**, not what the line does.
- **Everything readable works without JavaScript.** Scripts only add to it.
- **Only CSS and JavaScript that is Baseline: Widely available.** No new
  dependency without a written reason.
- **Keep old names working** when renaming a parameter or class.
- No model names in anything that lands in the repo.

## Easy to get wrong

- Color properties such as `--page-color` hold bare HSL channels, used as
  `hsl(var(--page-color) / 0.9)`. A whole color or an RGB triplet breaks them.
- `screen.css` is split into `@layer`s: a later layer wins whatever the
  selector's specificity.
- New interface text goes in both `i18n/en.yaml` and `i18n/el.yaml`.
- Releases stay on `v0.x.x`; see `RELEASING.md`.
