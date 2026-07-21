# Beyond Accounts website

The public website for [Beyond Accounts](https://beyondaccounts.co.uk) — an
Astro + Tailwind static site deployed to GitHub Pages. Replaces the old
TotalSolution template site (July 2026).

## Everyday tasks

### Write a blog post

Add a markdown file to `src/content/blog/`, push to `main`, done:

```markdown
---
title: 'Post title'
description: 'One-sentence summary shown in lists, search results, and RSS.'
pubDate: 2026-08-01
category: 'Tax tips' # or 'Budget updates' / 'Practice news'
---

Post body in markdown…
```

The filename becomes the URL (`my-post.md` → `/blog/my-post`). Add
`draft: true` to keep a post out of the live site. RSS at `/rss.xml` updates
automatically.

### Update tax rates (after a Budget)

Edit `src/pages/resources/index.astro` — the figures live in small tables and
lists near the top of the file. Update the “Last reviewed” line while there.
Guides live in `src/content/guides/` (markdown, `updated` field in the
frontmatter).

### Add the dental / charity testimonials when gathered

Add them to `src/data/testimonials.ts`, then render in the marked slots —
search for “Testimonial slot” in `src/pages/dentists.astro` and
`src/pages/charities.astro`.

### Company facts

Phone number, address, booking link, LinkedIn, etc. live in one place:
`src/data/site.ts`.

## Development

```sh
npm install
npm run dev      # local dev server
npm run build    # production build to ./dist
npm run preview  # serve the production build locally
```

## Deployment

Every push to `main` triggers `.github/workflows/deploy.yml`, which builds the
site and deploys to GitHub Pages. `public/CNAME` pins the custom domain
(beyondaccounts.co.uk); until DNS points at GitHub Pages, the
`*.github.io` URL redirects to the custom domain.

DNS cutover (Nauman): point the apex at GitHub Pages A/AAAA records and keep
TTL low during the switch. Then verify the domain under GitHub → Settings →
Pages and enable “Enforce HTTPS”.

## Structure notes

- **Redirects from old-site URLs** — `src/data/redirects.ts` is the single
  source of truth; it generates stub pages (`src/pages/[...redirect].astro`),
  feeds the smart 404, and keeps stubs out of the sitemap.
- **Brand assets** — optimised once from the handover pack via
  `scripts/prepare-assets.mjs` (expects the handover folder one level up;
  re-run only if artwork changes). Astro generates responsive WebP + PNG
  fallback at build time.
- **Design tokens** — `src/styles/global.css` (`--color-brand*`); Montserrat
  400/500/600 is self-hosted via `@fontsource/montserrat`.
- **Schema.org** — LocalBusiness/AccountingService JSON-LD in
  `src/layouts/BaseLayout.astro`.

## Post-launch to-dos (from the handover pack)

- [ ] DNS cutover before TotalSolution expiry (launch blocker — Nauman)
- [ ] Google Search Console: verify site, submit `/sitemap-index.xml`
- [ ] Google Business Profile: claim, start collecting reviews
- [ ] Dental + charity testimonials into the ready slots
- [ ] Office hours on /contact if wanted (deliberately omitted — not in the
      handover pack)
