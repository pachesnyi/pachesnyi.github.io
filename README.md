# pachesnyi.github.io

Personal site and blog built with Astro and Markdown.

## Development

```sh
npm install
npm run dev
```

## Writing

Add posts as Markdown files in `src/content/blog`.

Required frontmatter:

```yaml
---
title: "Post title"
description: "Short summary for lists and SEO"
pubDate: 2026-05-25
tags: ["AI", "Frontend"]
draft: false
---
```

Optional frontmatter: `updatedDate`, `authors`, `cover` + `coverAlt` (used as the social preview image), and `canonicalUrl` for posts first published elsewhere (sets `<link rel="canonical">`).

Tags get their own pages at `/blog/tags/<tag>/`. The RSS feed is at `/rss.xml` and the sitemap at `/sitemap-index.xml`.

## Design

Fonts (Darker Grotesque for headings, Mona Sans for text) come from Fontsource via Astro's Fonts API and are downloaded at build time. Colours and spacing are CSS variables at the top of `src/styles/global.css`. `public/og-default.png` is the social preview for pages without a cover.

The animations are plain TypeScript and canvas, in `src/scripts`:

- `char-grid.ts`: the falling code (`RainGrid`) and article covers drawn in characters (`ImageGrid`). Cover data is sampled from each post's `cover` at build time by `src/utils/brightness.ts`.
- `scenes.ts`: the pictures in "What I do", one per item in the same order as the list in `src/pages/index.astro`.
- `motion.ts`: the pause button and reduced-motion handling. Set `animated` on `BaseLayout` for any page where something moves by itself.

## Deployment

The site is static and can be deployed to GitHub Pages or Netlify.

For Netlify, the included `netlify.toml` builds with `npm run build` and publishes `dist`.

## Analytics

Cloudflare Web Analytics is enabled when this environment variable is set:

```sh
PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN=your-token
```

Umami counts clicks on links that have a `data-umami-event` attribute, such as the product links on `/ai-tools/`. It is enabled when this one is set:

```sh
PUBLIC_UMAMI_WEBSITE_ID=your-website-id
```

In Netlify, add them under **Site configuration → Environment variables** and redeploy.
