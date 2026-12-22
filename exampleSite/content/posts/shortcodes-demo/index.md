---
title: "Shortcodes demo"
date: 2026-04-22
description: "Exercises the custom shortcodes bundled with the onion theme."
tags: ["shortcodes", "theme"]
cover: gallery/a.png
---

This post is the one place that exercises every custom shortcode. It doubles
as both the Hugo-themes showcase and the CI smoke test.

## figure

The `figure` shortcode pipes a bundled image through the theme's
`render-image` partial, so it gets responsive `srcset`, WebP where Extended
is available, and the base64 placeholder trick for JPEGs.

{{< figure src="gallery/a.png" title="A figure" caption="With a caption." attr="credit" attrlink="https://example.org/" >}}

## gallery

Nested `figure` shortcodes, or every image in a bundle folder with `dir=`.
With no `mode`, images sit in a two-column grid.

{{< gallery >}}
{{< figure src="gallery/a.png" caption="Alpha" >}}
{{< figure src="gallery/b.png" caption="Bravo" >}}
{{< figure src="gallery/c.png" caption="Charlie" >}}
{{< /gallery >}}

### One by one

`mode="slides"`: previous / next, arrow keys, or swipe.

{{< gallery mode="slides" >}}
{{< figure src="gallery/a.png" caption="Alpha" >}}
{{< figure src="gallery/b.png" caption="Bravo" >}}
{{< figure src="gallery/c.png" caption="Charlie" >}}
{{< /gallery >}}

### Stacked

`mode="stacked"`: a pile. Click the top image, or the chevrons, for the next.

{{< gallery mode="stacked" >}}
{{< figure src="gallery/a.png" caption="Alpha" >}}
{{< figure src="gallery/b.png" caption="Bravo" >}}
{{< figure src="gallery/c.png" caption="Charlie" >}}
{{< /gallery >}}

### Contact sheet

`mode="contact"`, here filled with `dir="gallery"`. Click a
thumbnail to bring it to the top.

{{< gallery mode="contact" dir="gallery" />}}

## dailymotion

Iframe embed for a Dailymotion video. The id below is a public sample.

{{< dailymotion id="x9aohq6" >}}

## marginalia

Sidenotes stay in the margin on wide viewports and collapse to inline
`<aside>` blocks on narrow ones.

{{< marginalia >}}
A **margin note** supports inline markdown.
{{< /marginalia >}}

Body copy continues around it.

## section

`section` is a thin wrapper around `<section>` with optional `class` and
`style`.

{{< section class="note" >}}
Content inside a named section.
{{< /section >}}

## articles-list

`articles-list` renders a grouped list of pages by type, with an optional
tag filter and an item cap.

{{< articles-list types="posts" items=4 title="Recent posts" >}}

## simple-signup

A styled HTML form — no JavaScript, so works everywhere.

{{< simple-signup label="Subscribe for updates" placeholder="you@example.org" subscribe="Subscribe" name="email" action="https://example.org/subscribe" >}}

## files-list

Lists files matching a regex inside `static/`. Handy for PDF downloads.

{{< files-list dir="downloads" regexp=".txt$" >}}

## menu-social

Rendered inline; normally lives in the footer.

{{< menu-social >}}

## include

Pulls the rendered content of another page — handy for shared prose or
reusable callouts.

{{< include "/about" >}}
