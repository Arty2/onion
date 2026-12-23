---
title: "Articles filter"
date: 2026-04-21
description: "Exercises the articles-filter shortcode against a tag-filterable list."
tags: ["shortcodes", "theme"]
---

The `articles-filter` shortcode renders a tag picker that toggles
visibility on any list with class `articles-filterable`. Click a tag below
to filter the list. Only `visible` posts show at first; the rest, up to
`max`, appear when one of their tags is selected.

“Introduction” is translated in `i18n/en.yaml` and “Type & letters” is the
title of the tag's own page; the other tags show their names.

{{< articles-filter >}}

{{< articles-list class="articles-filterable" types="posts" visible=3 max=100 title="All posts" >}}
