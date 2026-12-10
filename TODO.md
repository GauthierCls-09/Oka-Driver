# TODO (every visible [TODO] on the site)

Run `node scripts/list-todos.mjs` after a build to see them page by page.

## Needed from Oka
- [ ] **Real reviews** with Google / TripAdvisor links → `reviews` in `site.json`. The reviews section shows a TODO until then. The trust bar says "Real reviews", so add them before launch.
- [ ] **Tour prices** (5 tours) → `tours[].price`. Until then: "Ask me for the price".
- [ ] **Tour durations** (5 tours) → `tours[].duration`.
- [ ] **What is not included** per tour (entrance fees? food? tips?) → `tours[].notIncluded`. Also check "Included" (only the snorkel gear and "Oka as your driver and guide" are listed).
- [ ] **What to bring** per tour: confirm lists and sarong policy (provided or rented?).
- [ ] **Waterfalls**: which ones? (Activities → Culture & nature.)
- [ ] **Activity prices**: all are "ask me" by design. Add numbers only if Oka wants them shown.
- [ ] **Practical info** → `practical` in `site.json`: car model and seats, payment methods, deposit, cancellation policy, entrance fees, child seat, pickup outside Amed. Matching FAQ answers: edit the `faq` entries marked [TODO].
- [ ] **About Oka**: his own story (3 to 5 paragraphs).
- [ ] **Stories of Bali** (4 drafts): every sentence marked `<!-- TODO: Oka to verify -->` must be checked, and a personal story added to each.
- [ ] Optional: email, Instagram, `sameAs` social links in JSON-LD.
- [ ] Confirm region grouping of transfers (Tabanan is under South, Batur under Central, Sidemen / Padang Bai under East).

## Map (tours pages)
- [ ] **Confirm pin positions.** Verified from public sources: Tirta Gangga, Ujung Water Palace, Besakih, Virgin Beach. **Approximate (shown as "Approximate location")**: Amed hub, Jemeluk, Lipah, Japanese Shipwreck (Banyuning), Berina Rice Terrace, Lempuyang (sources differ by 1 to 2 km), Lahangan Sweet, Lontar Museum, Maha Gangga Valley, Bebandem terraces. Fix them in `src/data/site.json` under `map.places` (`lat`, `lng`) and set `"approx": false`.
- [ ] **Incense-making workshop**: location not known, so it has no pin (`map.places.incense`).
- [ ] Map tiles come from OpenStreetMap (free, with attribution). The visitor's IP is seen by OpenStreetMap, but no cookies are set. If traffic grows, switch to a paid tile provider in `src/scripts/map.ts`.

## Photos needed (grey placeholders on the site)
oka-portrait (hero and About), amed-coast, car, snorkel-jemeluk, snorkel-lipah, shipwreck, berina-terraces, lempuyang, lahangan-sweet, lontar-museum, maha-gangga, tirta-gangga, incense, ujung, virgin-beach, bebandem, besakih, and one photo per activity (currently one shared placeholder).
The hero uses a wide photo of Oka with two guests until a better portrait exists.
- [ ] **Guest consent** for the 5 photos that show guests (one with a child).
- [ ] Optional static map image of Amed.

## Technical
- [ ] Set the real domain: `SITE_URL` when building (sitemap, robots, canonical, Open Graph all use `https://example.com` until then).
- [ ] Which language comes first (French or German)?
- [ ] Re-run Lighthouse after real photos are added.
