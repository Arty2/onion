#!/usr/bin/env bash
# Splits the text fonts into the files in static/fonts, so that a page
# downloads only the scripts it uses.
#
#   pip install fonttools brotli
#   tools/subset-fonts.sh <folder with the .ttf files>
#
# Sources: Alegreya 2.008 and Alegreya Sans 2.008 (github.com/huertatipografica),
# Fantasque Sans Mono 1.8.0, the "NoLoopK" variant (github.com/belluzj/fantasque-sans).
#
# The ranges are repeated as `unicode-range` in assets/styles/screen.css: change
# both together. Hosts may cache the files for a year, so give them new names
# when their contents change.
set -euo pipefail

src=${1:?folder with the .ttf files}
out=$(cd "$(dirname "$0")/../static/fonts" && pwd)

latin='U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+21A9,U+2212,U+2215,U+221E'
greek='U+0370-03FF,U+1F00-1FFF'
ext='U+0100-0130,U+0132-0151,U+0154-02C5,U+02C7-02D9,U+02DB,U+02DD-036F,U+0400-052F,U+1E00-1EFF,U+2070-208E,U+20A0-20AB,U+20AD-20BF,U+2113-2117,U+212E,U+2150-215F,U+2194-2199,U+21C4-21CA,U+2202-220F,U+2211,U+221A,U+222B,U+2248,U+2260-2265,U+23B8-23B9,U+2423,U+2500-25CF,U+27E8-27E9'

for font in {Alegreya,AlegreyaSans}-{Regular,Italic,Bold} FantasqueSansMono-{Regular,Bold}; do
	features=(--layout-features='*')
	# 1.8.0 added ligatures that draw -> and != as one sign in code
	[[ $font == Fantasque* ]] && features+=(--layout-features-=calt)
	for set in latin greek ext; do
		pyftsubset "$src/$font.ttf" --unicodes="${!set}" --flavor=woff2 \
			"${features[@]}" --output-file="$out/$font-$set.woff2"
	done
done
