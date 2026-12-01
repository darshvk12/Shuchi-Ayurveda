# Shuchi Ayurveda Website

Showcase website for **Shuchi Ayurveda**, built with **Next.js (App Router)**, **React** and **Tailwind CSS**, styled in Botanical Forest Green, Warm Ivory, and Antique Gold.

## Run locally

```bash
npm install
npm run dev
```

Then open `http://localhost:5173`.

```bash
npm run build   # production build (all pages are prerendered as static HTML)
npm run start   # serve the production build locally
```

## Project structure

- `app/` — pages: home (`page.tsx`), `products/`, `about/`, `contact/`, product pages (`[slug]/`), legal pages, 404, `sitemap.ts`, `robots.ts`
- `app/globals.css` — Tailwind entry + brand tokens (`bg-forest`, `text-gold`, `font-disp`, …)
- `public/assets/css/` — the original design system (`style.css`, `fx.css`), served untouched in a CSS layer below Tailwind utilities
- `components/` — React components (`Shell`, `Reviews`, `Stars`, `ProductCard`, …)
- `data/site.json` — product copy, herbs, process steps, certifications
- `data/reviews.ts` — **customer reviews and the overall rating shown on the home page**
- `content/` — legal page bodies (HTML fragments)
- `public/assets/` — images, videos, and the motion scripts (hero slider, scroll effects, quick view, compare, finder)
- `legacy-static/` — the previous Python-generated static site, kept for reference only (not deployed; safe to delete)

## Editing reviews

Open `data/reviews.ts`, add or edit an entry in `REVIEWS`, and set `REVIEW_SUMMARY.rating` to match your real customer rating. The section updates automatically.

## Deploy to Vercel

Vercel detects Next.js automatically — no extra configuration is needed.

**Option 1 — Vercel CLI**

```bash
npx vercel          # preview
npx vercel --prod   # production
```

**Option 2 — GitHub + Vercel dashboard**

1. Push this folder to a GitHub repository.
2. In Vercel, click **Add New Project**, import the repository, keep the defaults, and click **Deploy**.

Old `.html` URLs (for example `/about.html`) redirect permanently to the clean URLs (`/about`).
