# Personal Website

Hugo site for `cameroncandau.com`.

## Dev

```bash
hugo server --cleanDestinationDir --disableFastRender
```

Drafts are hidden unless you pass `-D`. Cleaning the output removes stale pages
that were published by an earlier build.

Check internal links and images after building:

```bash
hugo --cleanDestinationDir
python3 scripts/check-internal-links.py public
```

Check the tag filter with Node's built-in test runner:

```bash
node --test scripts/blog-filter.test.cjs
```

## New Writing

Using `archetypes/`:

Blog post:

```bash
hugo new --kind blog blog/my-post/index.md
```

Digital Garden entry:

```bash
hugo new --kind garden garden/my-topic/index.md
```

## OSCP Content

`content/projects/oscp/` contains the overview and timeline, `first-attempt/`
writeups, and the `second-attempt/` tracker and writeups. The study journal lives
in `content/blog/oscp-study-journal/`. Series metadata connects these pages.
Reusable runbooks live in `content/garden/oscp-reference/`; general command
notes live in `content/garden/notes/`. Both imported sections keep their aliases
in `_index.md` so `scripts/sync-reference-content.sh` preserves them during sync.
Old page URLs redirect through Hugo aliases. The CTF archive remains available
at its existing URLs, without a navbar entry.

## Projects

`content/projects/` holds project overviews and documentation, including the
versioned homelab builds, retrospectives, and OSCP preparation. Dated study
updates and learning posts live in `content/blog/`; reusable references live in
`content/garden/`. Tags and series connect related pages across sections.

## Cover Images

Procedural SVG generation for posts.

Generate one:

```bash
scripts/generate-cover-svg.sh 'foo' content/blog/foo/cover.svg
```

Recommended post layout:

```text
content/blog/x-http-headers/
  index.md
  cover.svg
```

## Theme Color Mapping

The profile image is stored in `assets/img/pfp.png`; `public/` is generated output.
The cover generator reads colors directly from `assets/css/schemes/ember.css`:

- Background: `--color-neutral-900` (`#0c0a09`)
- Text gradient start: `--color-primary-300` (`#fcd34d`)
- Text gradient middle: `--color-primary-500` (`#f59e0b`)
- Text gradient end: `--color-secondary-500` (`#ea580c`)

## TODO
### Blog Posts
- Tailscale OAuth with Zitadel / Entra
- Firefox profiles and global config
- Filtering content and distractions
	- Ublock origin
	- DNS filtering
	- https://bloom.inc/
	- [iOS](https://support.apple.com/guide/deployment/filter-content-dep1129ff8d2/web)
- Email deliverability
- Nixpkgs contribution
- OSCP vibecoded tools (OpIndex, payload-server, artifact-locker)
- thoughts on AI usage, productivity, and what it means to learn
