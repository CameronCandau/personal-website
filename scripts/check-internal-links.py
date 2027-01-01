#!/usr/bin/env python3
"""Check links and images in a built site without making network requests."""

import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit


class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        key = {"a": "href", "img": "src"}.get(tag)
        if key and attrs.get(key):
            self.links.append(attrs[key])


parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("directory", type=Path, help="Hugo output directory")
root = parser.parse_args().directory.resolve()
pages = sorted(root.rglob("*.html"))
if not pages:
    parser.error(f"No HTML pages found in {root}")

broken = []
for source in pages:
    page = Page()
    page.feed(source.read_text(encoding="utf-8"))
    relative = source.relative_to(root)
    base = "https://cameroncandau.com/" + relative.as_posix()
    for link in page.links:
        target = urlsplit(urljoin(base, link))
        if target.netloc != "cameroncandau.com":
            continue
        destination = root / unquote(target.path).lstrip("/")
        if destination.is_dir():
            destination /= "index.html"
        if not destination.is_file():
            broken.append((relative, link))

for source, link in broken:
    print(f"{source}: {link}")
print(f"Checked {len(pages)} pages: {len(broken)} broken internal link/image references")
raise SystemExit(bool(broken))
