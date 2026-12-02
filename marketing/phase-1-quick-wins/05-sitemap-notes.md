# Sitemap SEO Notes

## Blog (current)

- Index: `/blog` — every post, newest first
- Posts: `/blog/[slug]` — from `content/blog/*.md`
- Old archive URLs `/blog/archive` and `/blog/archive/[year]` redirect to `/blog`
- Sitemap: `app/sitemap.ts` includes all post slugs

## Submit to Google

1. https://search.google.com/search-console
2. Add property `zpdlearning.com`
3. Sitemaps → submit `https://zpdlearning.com/sitemap.xml`

## Parent guide

Pinned post `is-tutoring-the-right-fit` — priority 0.9 in sitemap. Print PDF at `/guides/is-tutoring-the-right-fit.pdf`. Old `/guides/parents-guide-to-zpd` redirects permanently.
