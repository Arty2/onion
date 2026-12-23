#!/usr/bin/env python3
"""Check the theme against what themes.gohugo.io asks for.

Rules: https://github.com/gohugoio/hugoThemesSiteBuilder#readme
Needs Python 3.11 and `hugo` on the PATH (or its path in $HUGO).
"""
import os
import re
import struct
import subprocess
import tempfile
import tomllib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
failed = 0


def check(ok, message):
    global failed
    failed += not ok
    print("ok  " if ok else "FAIL", message)


def text(name):
    path = ROOT / name
    return path.read_text(encoding="utf-8") if path.exists() else ""


def find(pattern, string):
    match = re.search(pattern, string)
    return match and match[1]


# theme.toml
theme = tomllib.loads(text("theme.toml"))
for key in ("name", "license", "description", "tags", "features"):
    check(theme.get(key), f"theme.toml: {key}")
for key in ("licenselink", "homepage", "demosite"):
    check(theme.get(key, "").startswith("https://"), f"theme.toml: {key} is an https address")
check(theme.get("author", {}).get("name") or theme.get("authors"), "theme.toml: author")

# one lowest Hugo version everywhere
lowest = theme.get("min_version")
check(lowest and find(r'min: "([^"]+)"', text("hugo.yaml")) == lowest, f"hugo.yaml: lowest Hugo is {lowest}")
check(find(r"hugo: '(\d[^']+)'", text(".github/workflows/build.yml")) == lowest, f"CI: builds with Hugo {lowest}")

check("Permission is hereby granted, free of charge" in text("LICENSE.txt"), "LICENSE.txt: MIT")
# a v2 or later path would need a suffix, see RELEASING.md
check(re.search(r"^module github\.com/arty2/onion$", text("go.mod"), re.M), "go.mod: module path")

# images: width and height sit at a fixed place in a PNG
for name, width, height in (("screenshot", 1500, 1000), ("tn", 900, 600)):
    path = ROOT / "images" / f"{name}.png"
    head = path.read_bytes()[:24] if path.exists() else b""
    w, h = struct.unpack(">II", head[16:24]) if head[:8] == b"\x89PNG\r\n\x1a\n" else (0, 0)
    check(w >= width and h >= height and w * 2 == h * 3, f"images/{name}.png: {w}x{h}, 3:2, at least {width}x{height}")

# README, without its code samples
readme = text("README.md")
prose = re.sub(r"`[^`\n]*`", "", re.sub(r"^```.*?^```", "", readme, flags=re.S | re.M))
images = re.findall(r"!\[[^]]*\]\(([^)\s]+)", prose) + re.findall(r'<img[^>]+src="([^"]+)', prose)
check(images and all(i.startswith("https://") for i in images), "README.md: images use absolute addresses")
anchors = {re.sub(r"[^\w\- ]", "", h.lower()).strip().replace(" ", "-") for h in re.findall(r"^#+ (.+)$", prose, re.M)}
for link in re.findall(r"\]\(([^)\s]+)", prose):
    if link.startswith("#"):
        check(link[1:] in anchors, f"README.md: section {link}")
    elif "://" not in link:
        check((ROOT / link).exists(), f"README.md: link {link}")
for shortcode in sorted((ROOT / "layouts/shortcodes").glob("*.html")):
    check(f"`{shortcode.stem}`" in readme, f"README.md: lists shortcode {shortcode.stem}")

# a new site that sets nothing but the theme, taken as a Hugo Module
with tempfile.TemporaryDirectory() as tmp:
    site = Path(tmp)
    (site / "content/posts").mkdir(parents=True)
    (site / "content/posts/first.md").write_text("---\ntitle: First\ndate: 2026-01-01\n---\nHello.\n")
    (site / "hugo.toml").write_text('baseURL = "https://example.org/"\ntitle = "New site"\ntheme = ["github.com/arty2/onion"]\n')
    # replace: test this copy, not the last release
    (site / "go.mod").write_text(f"module example.org/site\n\ngo 1.22\n\nrequire github.com/arty2/onion v0.0.0\n\nreplace github.com/arty2/onion => {ROOT}\n")
    run = subprocess.run([os.environ.get("HUGO", "hugo"), "--logLevel", "warn"], cwd=site, capture_output=True, text=True)
    log = run.stdout + run.stderr
    check(run.returncode == 0 and not re.search(r"WARN|ERROR|deprecated", log), "new site: builds without warnings")
    home, post = site / "public/index.html", site / "public/posts/first/index.html"
    check(home.exists() and "First" in home.read_text(), "new site: the home page lists the post")
    check(post.exists() and "Hello." in post.read_text(), "new site: the post is published")
    if run.returncode or "WARN" in log:
        print(log)

raise SystemExit(f"{failed} failed" if failed else 0)
