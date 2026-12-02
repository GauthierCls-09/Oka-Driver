# Oka · Amed Private Driver & Guide

Static website built with [Astro](https://astro.build). No backend, no cookies, no trackers. All bookings go to WhatsApp (+62 857-1121-1406).

## Run locally
```bash
npm install
npm run dev          # http://localhost:4321
```
```bash
npm run build        # outputs to dist/
npm run preview
node scripts/check-whatsapp.mjs   # checks every wa.me link in dist/ (number, text, price format)
node scripts/list-todos.mjs       # lists every visible [TODO] in the built site
```

## Change prices, tours, FAQ
Everything lives in **`src/data/site.json`**:
- `transfers`: `"price": 800000` (number, no dots). The site displays "IDR 800,000".
- `tours`: set `"price"` and `"duration"` (they are `null` now, which shows "Ask me for the price" and a [TODO]).
- `activityThemes`: each item has `"price": null` ("Ask me").
- `practical`: payment, deposit, cancellation, entrance fees, child seat, pickup. Replace `null` with text.
- `reviews`: add `{ "author", "date", "text", "source", "url" }` objects. Only real reviews.
- `faq`: questions and answers.

Stories of Bali are Markdown files in `src/content/stories/`. Each fact has a `<!-- TODO: Oka to verify -->` comment. Remove it only after Oka checks the fact, and remove the DRAFT banner in `src/pages/stories/[slug].astro`.

## Change photos
1. Put the image (JPG/PNG/WebP, large is fine) in `src/assets/photos/`.
2. In `src/data/site.json`, `photos`, set `"file": "your-file.jpg"` and an `"alt"` text for that key. Remove `"needed"`.
3. The site makes AVIF/WebP in several sizes automatically.

Grey boxes labelled "PHOTO NEEDED" show where a photo is missing.

## Deploy to Cloudflare Pages
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git.
3. Build command: `npm run build`. Output directory: `dist`. Node version: 22 (variable `NODE_VERSION=22`).
4. Add the environment variable `SITE_URL` with the real domain (for example `https://your-domain.com`). It sets canonical URLs, sitemap, robots.txt and Open Graph images.
5. Add your custom domain in Cloudflare Pages.

## Add French or German later
Astro i18n is enabled (`astro.config.mjs`). Copy `src/data/site.json` to `src/data/site.fr.json`, translate it, and create `src/pages/fr/` with the same pages reading the French file. The UI texts and WhatsApp message templates are in `src/lib/wa.ts` and the components. Move them into the data file per language when you add a language.

## Structure
```
src/data/site.json      all content, prices, FAQ, photo registry
src/content/stories/    Markdown stories (drafts)
src/lib/wa.ts           WhatsApp links and message templates, IDR formatting
src/components/         PriceFinder, BookingForm, TourBook, TourCard, Photo...
src/pages/              home, transfers, east-bali-tours, activities, about, stories, contact
src/scripts/booking.ts  the only client JavaScript (finder, tour choice, form, menu)
public/fonts/           self-hosted Fraunces (display) and Atkinson Hyperlegible (body)
```

## Tested
Lighthouse mobile on home, transfers, a tour page, activities: Performance 99–100, Accessibility 100, Best Practices 100, SEO 100. Layout checked at 375, 768 and 1280 px with no horizontal scroll. All 83 WhatsApp links checked for number and message.
