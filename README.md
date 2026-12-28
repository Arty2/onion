# onion

**Onion** is a theme for [Hugo](https://gohugo.io/), a program that builds static websites. It is made for blogs and personal sites, and is built around text: articles are set in a book typeface, with notes and details in the margin. It works without any settings of its own, and pages can be read without JavaScript. Onion was created by [Heracles Papatheodorou](https://heracl.es/) and is free software under the [MIT License](./LICENSE.txt).

A [live demo](https://heracl.es/onion/) is available.

![An article in onion, with its details, a drawing and a note in the left margin](https://raw.githubusercontent.com/arty2/onion/master/images/screenshot.png)


## Capabilities

### Reading

- **Margin notes.** Notes sit beside the text on wide screens and fold into it on narrow ones.
- **Article details.** Each article can list its table of contents, series, dates, tags and license.
- **Light and dark colors.** The theme follows the reader's device. A button switches between color schemes and remembers the choice.
- **Reduced motion.** Animations are limited for readers whose device asks for it.
- **Typefaces.** Serif, sans-serif and monospaced fonts are included, for Latin, Greek and Cyrillic.
- **Printing.** Pages have a separate print layout.

### Organizing

- **Article lists.** Lists can be placed on any page and shown as text, cards or thumbnails.
- **Tag filter.** Readers can narrow a list down to one or more tags.
- **Archive.** One page lists every article by year.
- **Search.** Articles can be searched in the browser, without a server. Search is off by default.
- **Menus.** Header and footer menus are filled in automatically, or set by hand.
- **Languages.** Pages link to their translations. The interface is available in English and Greek, and other languages can be added.

### Images and media

- **Galleries.** Images can be shown as a grid, one by one, as a pile, or as a contact sheet.
- **Automatic sizes.** Large images are converted to WebP and offered in two sizes.
- **Covers.** An article can have a cover image and a thumbnail.
- **Image effects.** Images can blend into the page color or cast a shadow.
- **Lightbox.** Linked images open enlarged on the same page.
- **3D models and video.** Pages can show 3D models and Dailymotion videos.

### Writing

- **Article types.** Besides ordinary articles, there are types for reviews with a rating and book details, for preformatted text such as poems, and for short notes.
- **Alerts.** Markdown alerts such as `> [!NOTE]` are supported.
- **Code.** Code samples are highlighted.
- **Repository content.** A README or other file can be included from GitHub, GitLab, Codeberg or Forgejo.
- **Custom styles and scripts.** They can be added to the whole site or to a single page.

### Publishing

- **Feeds.** The theme makes RSS and [JSON Feed](https://www.jsonfeed.org/) files with a summary of each article.
- **Metadata.** Pages carry Open Graph, schema.org and [microformats](https://microformats.org/) data for search engines and social networks.
- **Sharing.** Share links are plain links, with no tracking scripts. They are off by default.
- **Privacy.** Fonts and scripts are served from the site itself and no cookies are set. Dailymotion videos and Google Analytics, if used, contact other companies.
- **Early loading.** Browsers that support it load a page shortly before the reader opens it.


## Shortcodes

Shortcodes are short commands that add something to a page written in Markdown.

| Shortcode | Adds |
| --- | --- |
| `articles-list` | A [list of articles](#article-listing-modifiers) |
| `articles-filter` | [Buttons that filter a list](#article-filter) by tag |
| `figure` | An image with a caption |
| `gallery` | An [image gallery](#image-gallery) |
| `marginalia` | A margin note |
| `section` | A section with its own class or style |
| `include` | The content of another page or file |
| `forge-content` | A [file from a code repository](#forge-content) |
| `files-list` | Links to the files in a folder |
| `model-viewer` | A 3D model |
| `dailymotion` | A Dailymotion video |
| `menu-social` | Links to social media profiles |
| `simple-signup` | A newsletter sign-up form |


## Installation

Onion needs Hugo 0.158 or newer. Versions before 0.171 must be the Extended edition, which can convert images to WebP. The theme can be installed in any of three ways.

### As a Hugo Module (recommended)

```sh
hugo mod init github.com/you/your-site
hugo mod get github.com/arty2/onion@v0.1.0
```

Then in `hugo.toml`:

```toml
theme = ["github.com/arty2/onion"]
```

Update to a newer minor with `hugo mod get -u github.com/arty2/onion@v0.X.Y`. Pinning a minor (rather than `@latest`) gives reproducible builds; see [RELEASING.md](./RELEASING.md) for the v0.x.x versioning policy.

### As a Git submodule

```sh
cd themes
git submodule add https://github.com/arty2/onion
```

Update with:

```sh
git submodule update --remote themes/onion
```

### As a Git subtree

```sh
git remote add onion https://github.com/arty2/onion.git
git subtree add --prefix=themes/onion onion master --squash
```

Update with:

```sh
git subtree pull --prefix=themes/onion onion master --squash
```

Windows users will find `.bat` helpers for the two Git-based workflows in [`tools/`](./tools/).

With a submodule or subtree, set `theme = "onion"` in the site configuration.


## Example site

The [`exampleSite`](./exampleSite/) folder holds a small site that shows each feature:

```sh
cd exampleSite
hugo server
```


## Site configuration

No setting is required beyond the theme itself. [`config.default.toml`](./config.default.toml) lists and explains the available settings. It can be copied into a site as `hugo.toml` and edited.


## Feature toggles

These settings turn parts of the theme on or off:

```
showToc           showMeta           showShare
showGadgets       showLanguages      showAuthor
showSocial        showSearch
```

All are on by default except `showShare` and `showSearch`. They are set under `params` in the site configuration. `showToc`, `showMeta` and `showShare` can also be set in the front matter of a page. The older `snake_case` names, such as `show_toc`, still work.

Search also needs the `outputs` and `outputFormats` settings of [`config.default.toml`](./config.default.toml), which publish the `feed.json` file it reads.


## Theming

`params.theme` is a space-separated list of class tokens. All values are optional; pick at most one per category and combine freely. Set the same value via `theme:` in page front-matter to override per page.

**Themes** (colour palette):

- `theme--default` — light + dark
- `theme--peach`   — light + dark
- `theme--retro`   — light + dark
- `theme--gray`    — single scheme
- `theme--blue`    — single scheme

**Colour scheme** (defaults to OS preference if unset):

- `scheme--light`
- `scheme--dark`

**Layout modifiers**:

- `mod--newline`   — paragraph spacing instead of first-line indent
- `mod--fullwidth` — forces full-width content (`--max-content: 100%`)

The page is a CSS grid with named columns: `content`, `wide` (the text and a gutter on each side, used by covers), `before` and `after` (the margins) and `full`. Direct children of an article take any of them, e.g. `main > article > .cover { grid-column: full; }` for an edge-to-edge cover. The body text itself is normal flow in `content`. Margin notes are placed against the page, so don't put them inside an element with `position: relative`. Put screen-only rules in a site's `static/styles/custom.css`; print has no grid.

**Font modifiers**:

- `mod--font-serif` (default)
- `mod--font-sans`
- `mod--font-mono`
- `mod--font-local` — disables bundled webfonts; uses OS stacks

Combine, e.g. `theme = "theme--peach scheme--dark mod--font-sans"`.


## Customisation

### CSS variables

Every color, font stack, spacing unit, and typographic ratio is a CSS custom property declared on `:root` in `assets/styles/screen.css`. Override them in a site-level `static/styles/custom.css` or a page-level `custom.css` file in your content bundle.

### Custom CSS

Site-wide: `static/styles/custom.css`.
Per page: drop a `custom.css` file next to your `index.md` in a page bundle — it is inlined.

### Custom JavaScript

Site-wide: `static/scripts/custom.js`.
Per page: drop `custom.js` next to your `index.md`.

### Favicon

Add `static/favicon.png` or `static/favicon.ico`.


## Post and page front-matter

An image in the page's folder with `cover` in its file name becomes the cover, and one with `thumbnail` becomes the picture in lists. `featured` does both. The front matter can name other images.

Standard Hugo front-matter supported: `title`, `tags`, `series`, `draft`, `description`, `summary`.

Theme-specific front-matter:

```yaml
cover           # image at the top of the article
thumbnail       # image in article lists
featured        # both of the above
show_meta
show_toc
show_share
license
rating          # 1–5
dateRead
dateCreated
crosspost
directURL       # override destination URL for the article
Forge           # "host/owner/repo" — fetches license + last-pushed via API
                # (github.com / gitlab.com / codeberg.org auto-detected)
Github          # legacy: "org/repo" — still works, treated as github.com
forge_platform  # required for unrecognised hosts: github | gitlab | forgejo
forge_label     # override the display label (default: auto from host)
publication:
  title
  subtitle
  titleOriginal
  author
  publisher
  published
  pages
  ISBN          # list
```


## Article-listing modifiers

`{{< articles-list class="…" >}}` accepts space-separated classes. Each toggles a display tweak independently:

| Class          | Effect                                 |
| -------------- | -------------------------------------- |
| `preformatted` | Narrow, monospace summaries            |
| `cluster`      | 3-up flex grid                         |
| `no-taxa`      | Hide all taxonomy chips                |
| `no-types`     | Hide post-type chips                   |
| `no-tags`      | Hide tag chips                         |
| `no-time`      | Hide publication date                  |
| `no-summary`   | Hide article summary                   |
| `no-text`      | Hide all text — thumbnails only        |
| `no-gap`       | Collapse the gutter between cards      |

**Limits:**

| Parameter | Default | Effect |
| --------- | ------- | ------ |
| `visible` | `12`    | How many posts the list shows. `items` is the older name and still works. Set a site-wide default with `params.articlesList.visible`. |
| `max`     | same as `visible` | How many posts are rendered. The ones past `visible` stay hidden until a selected tag in `articles-filter` matches them. |

```hugo
{{< articles-list class="articles-filterable" visible=20 max=100 >}}
```

Every rendered post adds to the page's HTML; images in hidden posts are not downloaded until they are shown. Without JavaScript the hidden posts stay hidden, so set `more="…"` to link to the full listing.

Two activation classes pair with related shortcodes:

- `articles-filterable` — opt in to client-side tag filtering driven by `{{< articles-filter >}}`. Whole tags are matched against the `data-tags` attribute the shortcode emits.
- `stack` — used by the archives template to group entries by year.


## Article filter

`{{< articles-filter >}}` renders a clickable bar of taxon buttons that hide/show items in any sibling `{{< articles-list class="articles-filterable" >}}`. Filtering is client-side, multi-select, and degrades to a post-count display when JavaScript is unavailable.

The shortcode walks `site.Taxonomies.tags` by default and renders one button per term, plus a reset button.

**Parameters:**

| Parameter   | Effect                                                          |
| ----------- | --------------------------------------------------------------- |
| `class`     | Extra classes on the rendered `<div class="taxonomy-filter">`.  |
| `tagfilter` | A single taxon slug to *exclude* from the filter bar (e.g. hide a `meta` tag from end users). |

**Useful classes via `class="…"`:**

| Class    | Effect |
| -------- | ------ |
| `sticky` | Pin the filter bar to the viewport top (`position: sticky; top: 0`). Useful when the listing is long. |

`sticky` is a generic helper rather than a filter-specific modifier; it just happens to be applied to the filter via this shortcode's `class` parameter.

**Pairing with `articles-list`:** the filter operates on any element matching `.articles-filterable [data-tags]`. Typical usage:

```hugo
{{< articles-filter class="sticky" >}}
{{< articles-list  class="articles-filterable" >}}
```

**Noscript fallback:** without JavaScript the bar still renders, with each taxon showing its post count (e.g. `tag (12)`). The reset button is hidden in this mode.


## Image gallery

```hugo
{{< gallery mode="slides" >}}
  {{< figure src="one.jpg" caption="One" >}}
  {{< figure src="two.jpg" caption="Two" link="two.jpg" >}}
{{< /gallery >}}

{{< gallery mode="contact" dir="photos" />}}
```

| `mode`    | Look                                                             | Older class name   |
| --------- | ---------------------------------------------------------------- | ------------------ |
| (none)    | Two-column grid                                                  | —                  |
| `slides`  | One image at a time: previous / next, arrow keys, swipe          | —                  |
| `stacked` | Overlapping pile; clicking brings the next image to the top      | `shuffled`, `pile` |
| `contact` | Current image on top, the others below as small square thumbnails | `spread`           |

The older names still work in `class`. All modes but the grid can be swiped left and right on a touch screen, and share a bar with the current caption on the left and a counter between previous / next chevrons on the right. `dir` uses every image in a folder of the page bundle, each linked to its original; captions come from the file names, or from `title` in the page's `resources` front matter. `class="no-caption"` hides captions.

An image with a `link` to itself opens in the lightbox. In a pile or contact sheet, that applies to the current image; clicking another one brings it to the top first.

Without JavaScript `slides` still scrolls, and piles and contact sheets are shown as a grid. All modes print as a grid.


## Image modifiers

Append a `#fragment` to any image URL to apply visual-treatment classes. Works in plain markdown (`![alt](src#fragment)`), in `{{< figure >}}`, and on remote images. The fragment is forwarded as the `class` attribute on the rendered `<img>` by the markdown image render hook (`layouts/_default/_markup/render-image.html` → `layouts/partials/render-image.html`).

| Fragment    | Effect                                                          |
| ----------- | --------------------------------------------------------------- |
| `#blend`    | Theme-aware blend (multiply in light, screen + invert in dark)  |
| `#screen`   | `mix-blend-mode: screen` (always)                               |
| `#multiply` | `mix-blend-mode: multiply` (always)                             |
| `#shadow`   | Drop-shadow using the active theme's shadow colour              |

Combine by URL-encoding a space, e.g. `![diagram](architecture.svg#blend%20shadow)`.

The `{{< include >}}` shortcode inlines content as-is and does NOT process `#fragment` modifiers — use `{{< figure >}}` or plain markdown image syntax instead.


## Forge content

`{{< forge-content >}}` fetches a README (or any file) from a public GitHub / GitLab / Forgejo / Codeberg repo at build time and inlines its rendered Markdown.

```hugo
{{< forge-content repository="github.com/owner/repo"     branch="main" >}}
{{< forge-content repository="gitlab.com/group/project"  branch="main" >}}
{{< forge-content repository="codeberg.org/owner/repo"   branch="main" >}}
```

| Parameter    | Default      | Effect                                                                 |
| ------------ | ------------ | ---------------------------------------------------------------------- |
| `repository` | —            | `host/owner/repo` (unified) or `owner/repo` (legacy, GitHub assumed).  |
| `branch`     | (repository default) | Branch / tag / ref. Set it only to pin one.                    |
| `path`       | (empty)      | File path. Empty fetches the README — GitHub uses its dedicated endpoint; GitLab / Forgejo probe `README.md`, `README`, `readme.md` in order. |
| `platform`   | auto-detect  | `github` / `gitlab` / `forgejo`. Required for unrecognised hosts (e.g. self-hosted GitLab — also addable to `params.forgeContent.gitlabHosts`). |
| `unsafe`     | `false`      | When `true`, allows inline `<svg>` / `<math>` from trusted sources. All other dangerous tags remain stripped regardless. |

Relative links in the fetched file lead to the forge's file viewer. Links to the repository's own images lead to the image file instead, so they open in the lightbox.

**Security.** Untrusted remote markdown passes through three filters before `markdownify`:

1. **Hugo shortcode delimiters are neutralised** — `{{<`, `{{%`, `>}}`, `%}}` are replaced with full-width lookalikes (`｛｛`, `｝｝`) so a malicious README cannot inject server-side template directives.
2. **Dangerous HTML tags are entity-escaped** — `<script>`, `<iframe>`, `<object>`, `<embed>`, `<form>`, `<input>`, `<button>`, `<style>`, `<link>`, `<meta>`, `<base>`, `<noscript>` (and `<svg>` / `<math>` unless `unsafe="true"`) render as visible escaped text rather than executing.
3. **Dangerous attributes are stripped** — `on*=` event handlers, `javascript:` URIs in `href` / `src` / `xlink:href`, and IE `expression()` styles are removed wherever they appear; the containing tag survives but loses the attack vector.

This is a denylist, not a strict GFM allowlist. For most READMEs it's sufficient; for syndicating content from attacker-controlled repositories, run a dedicated sanitiser as a build step.


## Labels and translations

Tags, series, post types, section headings and footer menu entries are shown by the first of these that exists:

1. **A translation** of the name in the site's own `i18n/<language>.yaml`. Section headings are looked up in lowercase. If the current language has none, Hugo uses the default language's, unless `enableMissingTranslationPlaceholders` is on.
2. **The title of its page**, for names that have one, e.g. `content/tags/typography/_index.md`, or `_index.el.md` for Greek.
3. **The name as written**, e.g. `typography`.

```yaml
# i18n/el.yaml
typography:
  other: Τυπογραφία
```

A missing label is never blank, and never shows Hugo's `[i18n]` placeholder. In a site's own templates, use `{{ partial "label" (dict "key" .Name "page" .) }}`.


## Migrating from another theme

Onion shares many setting names with [PaperMod](https://adityatelange.github.io/hugo-PaperMod/), [Hextra](https://imfing.github.io/hextra/), [Stack](https://stack.jimmycai.com/), [Congo / Blowfish](https://blowfish.page/) and [Anatole](https://github.com/lxndrblz/anatole). The main ones are:

| Their key | onion equivalent |
| --- | --- |
| `params.images` (default OG image) | the same |
| `params.mainSections` | the same |
| `params.dateFormat` / `params.DateFormat` | `params.dateFormat` |
| `params.author` (object) | `params.author` — same shape (`name`, `email`, `image`, …) |
| `params.socialIcons` (PaperMod) | `[[params.social]]` with `name` + `url` |
| `params.ShowToc`, `params.ShowReadingTime`, etc. | `params.showToc`, etc. (camelCase) |
| `params.defaultTheme = "dark"` (PaperMod) | `params.theme = "theme--default scheme--dark"` |
| `params.colorScheme` (Congo) | `params.theme = "… scheme--dark"` (or omit for OS-driven) |


## Bundled webfonts

All fonts include Latin, Greek and Cyrillic ranges, and are served as WOFF2 only. Each is split into a Latin, a Greek and an extended file, so that a page downloads only the scripts it uses; `tools/subset-fonts.sh` makes the files from the original fonts and lists their versions.

- [Alegreya](https://www.huertatipografica.com/en/fonts/alegreya-ht-pro) (serif, default)
- Alegreya Sans (sans-serif)
- [Fantasque Sans Mono](https://github.com/belluzj/fantasque-sans) (monospace)
- Subset of [Feather icons](https://feathericons.com/) via [IcoMoon](https://icomoon.io/).


## Bundled JavaScript

Pages can be read without JavaScript; scripts only add to them. All of them are part of the theme.

| Script | Purpose | Load strategy |
| --- | --- | --- |
| `onion.js` | Theme toggle, gadget scroller, image galleries | always, `async` |
| `askolonion.js` | Client-side search | with `show_search`, deferred |
| `fuse-7.5.0.basic.min.js` | Fuzzy matching for the search | imported by `askolonion.js` when the search is first used |
| `simple-lightbox` 2.14.3 | Image lightbox | injected by `onion.js` only if the page contains image links |
| `model-viewer.min.js` 4.4.0 | 3-D model viewer | injected by `partials/scripts.html` only on pages that use `{{< model-viewer >}}` |

Prefetch/prerender is delegated to the browser via [Speculation Rules](https://developer.mozilla.org/en-US/docs/Web/API/Speculation_Rules_API) — no JavaScript required.


* * *

© 2018–2026 [Heracles Papatheodorou](https://heracl.es) a.k.a. [@heracles](https://www.mastodon.social/@heracles). [MIT Licence](./LICENSE.txt). Changes are listed in the [changelog](./CHANGELOG.md).
