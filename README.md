# 600 Tasks in Chemistry — WordPress Theme

A new, professional WordPress website for **"600 задач з хімії"** by **Кукса Сергій Петрович** (Serhii Kuksa), rebuilding the existing React/GitHub Pages site as a CMS-managed WordPress theme.

This is a gift project: the original site was hand-built by a friend (Юра) in React + a (currently un-hosted) Node.js/MongoDB backend. The goal is a maintainable, SEO-friendly WordPress site the author can manage himself.

## Status

Planning / analysis phase. See [`docs/`](./docs/).

- [`docs/01-analysis.md`](./docs/01-analysis.md) — analysis of the existing site, content inventory, and proposed plan.
- [`docs/reference/`](./docs/reference/) — screenshots of the live site.

## HTML preview (static prototype)

The redesigned static site lives in [`html/`](./html/). It is published automatically on every push to `main` via GitHub Actions.

**Live preview:** https://ragmon.github.io/600-tasks-preview/

Repository: https://github.com/ragmon/600-tasks-preview

Local preview:

```bash
cd html && python3 -m http.server 8080
# open http://localhost:8080
```

## Original site

- Live: https://yurkokuksa.github.io/600-t
- Source: https://github.com/yurkokuksa/600-t (cloned locally to `../_reference-source` for analysis, not committed here)
