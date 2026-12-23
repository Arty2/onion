#!/usr/bin/env bash
# Capture images/screenshot.png (1500x1000) and images/tn.png (900x600), the
# sizes themes.gohugo.io asks for.
# Usage, with `cd exampleSite && hugo server` running:
#   tools/screenshot.sh
#   tools/screenshot.sh https://your.url/page/
#
# Needs ImageMagick. If Playwright has no browser yet, run
# `npx playwright@1 install chromium` first.

set -eu

URL="${1:-http://localhost:1313/posts/the-onion/}"
OUT="$(cd "$(dirname "$0")/.." && pwd)/images"

npx --yes playwright@1 screenshot \
    --viewport-size=1500,1000 \
    --color-scheme=light \
    --wait-for-timeout=1000 \
    "$URL" "$OUT/screenshot.png"

# Scaled down, not captured at 900x600: that width has no margin notes.
convert "$OUT/screenshot.png" -resize 900x600 -strip "$OUT/tn.png"

echo "Wrote $OUT/screenshot.png and $OUT/tn.png"
