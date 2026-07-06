# Portfolio

![Portfolio cover](assets/readme-cover.svg)

Source for [mertefekurt.me](https://mertefekurt.me), my personal site and project index.

## What matters here

- Plain HTML, CSS, and JavaScript
- No build step, package manager, trackers, or framework runtime
- Static GitHub Pages deployment from the repository root
- Custom domain preserved through `CNAME`
- Self-hosted font files and a small theme system
- SEO metadata, Open Graph tags, JSON-LD, `robots.txt`, and `sitemap.xml`

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000`.

## Structure

```text
index.html       single-page portfolio
css/style.css    layout, visual tokens, themes
js/main.js       navigation, theme toggle, scroll behavior
img/photo.jpg    portrait and social preview image
fonts/           self-hosted webfont
CNAME            custom domain configuration
```

## Deployment

The site is served by GitHub Pages from the repository root. Keep `CNAME` unless the custom domain changes.
