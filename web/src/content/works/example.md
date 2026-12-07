---
title: Przykładowy projekt · Example Work
banner: /works/example/banner.jpg
year: 2026
role: Design / Development
tags: [Interactive, Example]
link: https://example.com
---

> **This is a work detail template (Szablon szczegółów projektu).** Copy this file to
> `src/content/works/<slug>.md`, where `<slug>` matches the `slug` of an item in
> `src/data/works.ts`. Opening that item will then render the full detail view;
> otherwise the modal falls back to the shared placeholder. Because `example` matches
> no item, this file never renders on the site — it is for reference only.

## Subheading

Standard Markdown is supported: **bold**, *italic*, [external link](https://example.com), and lists:

- Point one
- Point two
- Point three

## Images & Video

Place media under `public/works/<slug>/` and reference it with `/works/...` absolute paths
(`public/works/` is gitignored by default, see `.gitignore`):

![Example image](/works/example/1.jpg)

<video src="/works/example/demo.mp4" autoplay muted loop playsinline></video>

---

Supported frontmatter fields (all optional):

| Field | Description |
| --- | --- |
| `title` | Detail title (defaults to the work name in `works.ts`) |
| `banner` | Top banner image path (defaults to a gradient placeholder) |
| `year` | Year |
| `role` | Role / responsibilities |
| `tags` | Tag array, e.g. `[Interactive, FWA]` |
| `link` | External URL rendered as the "Visit site" button |
