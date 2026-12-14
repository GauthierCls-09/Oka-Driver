# TODO: everything still open

Run `node scripts/list-todos.mjs` after a build to see the [TODO] notes that are visible on the site, page by page.

## 1. Before launch (blocking)
- [ ] **Real reviews.** Paste the latest Google reviews (author, date, stars, exact text) into `reviews` in `src/data/site.json`. The "What guests say" section is empty until then, and the trust bar says "Real reviews".
- [ ] **Domain name.** Set `SITE_URL` in Vercel (sitemap, robots, canonical links and Open Graph all use `https://example.com` until then).
- [ ] **Tour prices.** The 5 tours show "Ask me for the price". Add `tours[].price` only if Oka wants prices shown.
- [ ] **Delete old Vercel deployments** (they may still serve the unblurred photos from older commits).
- [ ] **Re-run Lighthouse** (mobile) on all pages now that real photos are in. Last run was before the photos.

## 2. Payment link (new, to decide)
- [ ] **Add a payment link to the website?** The site has no payment today ("No payment on this website"). Oka accepts cash (IDR or euro) and bank transfer, and sometimes asks for a deposit of IDR 100,000.
  - Decide with Oka: deposit only, or full payment? One link for all, or one per tour/transfer?
  - Options: a hosted payment link (Stripe, PayPal.me, Wise, or an Indonesian provider such as Xendit or Midtrans), or simply showing his bank transfer details.
  - What I need: which provider Oka has or wants, and the link. Fees and payout in Indonesia must be checked by Oka.
  - Privacy: use a plain link that opens the provider's page. No embedded checkout script, so the site stays free of cookies and trackers.
  - Then update the wording "No account, no payment on this website" and the FAQ "How do I pay?".

## 3. Answers needed from Oka
- [ ] **Maximum number of passengers.** The car has 7 seats, the original brief said 4.
- [ ] **Entrance fees for the other stops:** Berina, Lontar Museum, Maha Gangga, Ujung, Bebandem, incense workshop, snorkel spots. (Visible [TODO] on 4 tour pages.)
- [ ] **West-coast transfers.** The price list still has Canggu / Uluwatu, Tabanan, Pemuteran and Gilimanuk, but the site says "all around Bali, except the west coast". Remove them, or ask Oka whether he really drives there.
- [ ] **Confirm "no waiting time and no extra-hour charge"** is what Oka means.
- [ ] **Booking changes.** Cancellation is answered (no penalties). Can guests change the date or time?
- [ ] **Confirm the region grouping** of transfers (Tabanan under South, Batur under Central, Sidemen / Padang Bai under East).
- [ ] **Activity prices.** All are "ask me" by design. Add numbers only if Oka wants them shown.
- [ ] **Business name** for the footer and which second language comes first (French or German).

## 4. Map (tour pages)
- [ ] **Confirm pin positions** (visible [TODO] on the tour pages). Approximate: Amed hub, Jemeluk, Lipah, Japanese Shipwreck, Berina, Lempuyang, Lahangan Sweet, Lontar Museum, Maha Gangga, Bebandem. Fix `map.places` in `src/data/site.json` (`lat`, `lng`, `"approx": false`).
- [ ] **Incense workshop:** location unknown, so no pin.
- [ ] **Contact page map is a Google Maps screenshot.** Google's terms usually do not allow reuse. Replace it with an OpenStreetMap-based image (with credit) before launch, or accept the risk.
- [ ] Map tiles on the tour pages come from OpenStreetMap. If traffic grows, switch to a paid tile provider in `src/scripts/map.ts`.

## 5. Photos
- [ ] **Missing photos (grey placeholders):** Amed coast, Lontar Museum, Maha Gangga Valley, Uluwatu (for the Uluwatu activity), Tenganan details.
- [ ] **Lahangan Sweet:** is the dusk photo really Lahangan Sweet? (used provisionally)
- [ ] **Five photos received but not placed** (location unknown): mirror-water gate with stairs and a man in a sarong, rice terraces under a thatch roof, rice field with a hut, diver at a coral-covered wreck, snorkeler with a sea turtle.
- [ ] **Kecak photo:** it looks like Uluwatu and is used there. Confirm the place.
- [ ] **Photo rights:** several photos look like they come from the internet. The owner confirmed rights are OK. Keep that confirmation on file.

## 6. Done recently (for reference)
- Photos: 25+ added with correct names. Children's faces blurred or covered, licence plate blurred. Guest consent confirmed.
- Content: practical info, entrance fees, what to bring, cancellation (no penalties), Oka's story, email, Instagram and Facebook links.
- Design: new home page (quick menu, coverage section, tours vs activities, brown booking form), About page with the portrait beside the text, grammar and spelling pass (US English).
- Git: history purged twice (old unblurred photos). GitHub may still hold the old commits until it cleans them up. Ask GitHub Support if needed.
