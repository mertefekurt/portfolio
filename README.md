# Portfolio

Source for [mertefekurt.me](https://mertefekurt.me) — the personal site of Mert Efe Kurt, a software developer in Istanbul building local-first tools for LLM evaluation, agent reliability, and RAG quality.

## Overview

- Plain HTML, CSS, and JavaScript — no build step, no package manager, no trackers
- Published as a static GitHub Pages site from the repository root
- Custom domain preserved through `CNAME`
- Self-hosted Geist variable font; system monospace for terminal styling
- Featured projects rendered as hand-styled terminal mockups (no heavy screenshots)
- System-aware dark and light themes with a manual toggle (persisted in `localStorage`)
- Reveal-on-scroll and active-section navigation, both respecting `prefers-reduced-motion`
- SEO metadata, Open Graph tags, JSON-LD Person schema, `robots.txt`, and `sitemap.xml`

## Local development

```bash
python3 -m http.server 8000
```

Then open `http://127.0.0.1:8000`.

## Structure

```text
index.html       Single-page portfolio
css/style.css    Visual system: tokens, terminal component, layout, themes
js/main.js       Theme toggle, mobile nav, reveal, active-section highlight
img/photo.jpg    Portrait used in the contact section and social previews
fonts/           Self-hosted Geist variable webfont
favicon.svg      Monogram favicon
CNAME            Custom domain configuration
robots.txt       Crawler rules
sitemap.xml      Sitemap for mertefekurt.me
```

## Deployment

The site is served by GitHub Pages from the repository root. Do not remove `CNAME` unless the custom domain changes.
