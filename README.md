# mertefekurt.me

Static source for my personal site.

![Portfolio cover](assets/readme-cover.svg)

## What this repo is

No framework, no build step, no trackers. The site is plain HTML, CSS, and JavaScript, published from the repository root with GitHub Pages.

## Local preview

```bash
python3 -m http.server 8000
```

Open `http://127.0.0.1:8000`.

## File tour

```text
index.html       page structure and content
css/style.css    layout, visual tokens, dark/light themes
js/main.js       navigation, theme toggle, reveal behavior
img/photo.jpg    portrait and social preview image
fonts/           self-hosted Geist files
CNAME            custom domain
```

Keep `CNAME` unless the domain changes.
