# Hiring Forms

Astro-powered marketing site + blog for Hiring Forms, built for SEO from the ground up.

## Project structure

```text
/
├── public/                     Static assets (favicon, etc)
├── src/
│   ├── components/
│   │   └── Seo.astro           Reusable meta/OG/Twitter/JSON-LD tag output
│   ├── content/
│   │   └── blog/                Blog posts (markdown/MDX)
│   ├── content.config.ts       Blog content collection schema
│   ├── layouts/
│   │   └── BaseLayout.astro    HTML shell + site-wide JSON-LD, wraps Seo.astro
│   ├── lib/
│   │   └── api.ts              Placeholder API layer for form data — wire up real endpoints here
│   ├── pages/
│   │   ├── index.astro         Home (placeholder — landing page design comes next)
│   │   ├── 404.astro
│   │   ├── robots.txt.ts       Generated robots.txt (references sitemap)
│   │   ├── rss.xml.js          Blog RSS feed
│   │   ├── blog/
│   │   │   ├── index.astro     Blog listing
│   │   │   └── [...slug].astro Blog post detail (Article JSON-LD)
│   │   └── forms/
│   │       ├── index.astro     Listing of all forms (internal links for crawlers)
│   │       └── [slug].astro    One SEO'd page per form, statically generated from the API
│   └── consts.ts               Site name/description/URL — single source of truth
└── astro.config.mjs            site URL, sitemap + MDX integrations
```

## SEO setup

- **Per-page meta**: every page goes through `Seo.astro` (title, description, canonical, OG, Twitter card, robots).
- **Structured data**: `BaseLayout` emits sitewide `Organization`/`WebSite` JSON-LD; blog posts add `BlogPosting`; form pages add `WebPage` (upgrade to `JobPosting` once the API exposes job fields — see the TODO in `src/pages/forms/[slug].astro`).
- **Sitemap**: `@astrojs/sitemap` generates `sitemap-index.xml` automatically at build time from all static routes, including every form page.
- **Forms from the API**: `src/lib/api.ts` is a placeholder — `getAllForms()` currently returns `[]`. Once the real API exists, `forms/[slug].astro` uses `getStaticPaths()` to pre-render one fully static, crawlable page per form at build time. If forms need to go live without a rebuild, switch that route to on-demand rendering (`export const prerender = false` + a server adapter) instead.
- **Blog**: Astro content collections (`src/content.config.ts`) power `/blog`, `/blog/[slug]`, and `/rss.xml`.
- **Domain**: update `SITE_URL` in [`src/consts.ts`](src/consts.ts) with the real production domain before launch — it feeds canonical URLs, the sitemap, and `robots.txt`.

## Node version note

This project pins `astro@5` (not the newest `astro@7`) because the installed Node is `v22.9.0`, and Astro 7 requires `>=22.12.0`. Upgrade Node and run `npm install astro@latest @astrojs/sitemap@latest @astrojs/mdx@latest @astrojs/rss@latest` when ready to move up.

## Commands

| Command            | Action                                      |
| :------------------ | :------------------------------------------ |
| `npm install`        | Install dependencies                        |
| `npm run dev`         | Start local dev server at `localhost:4321`  |
| `npm run build`        | Build production site to `./dist/`          |
| `npm run preview`       | Preview the build locally                    |
