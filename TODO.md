# TODO (every visible [TODO] on the site)

Run `node scripts/list-todos.mjs` after a build to see them page by page.

## Needed from Oka
- [ ] **Real reviews** with Google / TripAdvisor links → `reviews` in `site.json`. The reviews section shows a TODO until then. The trust bar says "Real reviews", so add them before launch.
- [ ] **Tour prices** (5 tours) → `tours[].price`. Until then: "Ask me for the price".
- [x] Tour durations: start 8 am, flexible (answered).
- [x] Not included: entrance fees and food (answered). Still open: **entrance fees for the other stops** (Berina, Lontar Museum, Maha Gangga, Ujung, Bebandem, incense workshop, snorkel spots).
- [x] (old) **What is not included** per tour (entrance fees? food? tips?) → `tours[].notIncluded`. Also check "Included" (only the snorkel gear and "Oka as your driver and guide" are listed).
- [x] What to bring and sarong: answered (sarong free with Lempuyang and Besakih tickets; not needed at Lahangan Sweet and Tirta Gangga).
- [x] Waterfalls: Sekumpul, Gitgit, Tukad Cepung, Kanto Lampo, Tegenungan (answered).
- [ ] **Activity prices**: all are "ask me" by design. Add numbers only if Oka wants them shown.
- [x] Practical info answered: car (Toyota Avanza 2016), payment, deposit, child seat, pickup, waiting time, WhatsApp 24 h. Still open: **cancellation policy**, and the **maximum number of passengers** (car has 7 seats; the original brief said 4).
- [x] About Oka: his story added (confirmed: first-born and only boy).
- [x] Email and Instagram added. Still open: Facebook page link (only the name "Oka Prayoga" is shown).
- [ ] Confirm region grouping of transfers (Tabanan is under South, Batur under Central, Sidemen / Padang Bai under East).

## Map (tours pages)
- [ ] **Confirm pin positions.** Verified from public sources: Tirta Gangga, Ujung Water Palace, Besakih, Virgin Beach. **Approximate (shown as "Approximate location")**: Amed hub, Jemeluk, Lipah, Japanese Shipwreck (Banyuning), Berina Rice Terrace, Lempuyang (sources differ by 1 to 2 km), Lahangan Sweet, Lontar Museum, Maha Gangga Valley, Bebandem terraces. Fix them in `src/data/site.json` under `map.places` (`lat`, `lng`) and set `"approx": false`.
- [ ] **Incense-making workshop**: location not known, so it has no pin (`map.places.incense`).
- [ ] Map tiles come from OpenStreetMap (free, with attribution). The visitor's IP is seen by OpenStreetMap, but no cookies are set. If traffic grows, switch to a paid tile provider in `src/scripts/map.ts`.

## Photos needed (grey placeholders on the site)
Added from Oka: portrait, car, Tirta Empul (2), Taman Beji, rafting, ATV, 5 waterfalls (Sekumpul, Gitgit, Tukad Cepung, Kanto Lampo, Tegenungan), Batur sunrise, Agung summit, Virgin Beach, incense workshop, Lempuyang gates, Tirta Gangga (2), and one dusk view.
Still missing: amed-coast, lahangan-sweet (the dusk view is used provisionally), lontar-museum, maha-gangga, and photos for Uluwatu (the Kecak photo is used for Tanah Lot as you labelled it), Tenganan details. Kecak photo: confirm which temple it shows (Uluwatu or Tanah Lot).
- [ ] **Check the dusk photo** shown for "Sunrise or sunset at Lahangan Sweet": is it really Lahangan Sweet?
- [x] Taman Beji confirmed.
- [x] Photo rights confirmed OK: several photos look like they come from the internet (waterfalls, Tirta Empul, Batur sunrise, Tirta Gangga). Confirm Oka owns them or has permission.
- [x] Children's faces blurred (Lempuyang, Tirta Empul) and the car licence plate blurred. Still open: consent of the adult guests on the Mount Agung and Lempuyang photos.
- [ ] **Guest consent** for the 5 photos that show guests (the photo with the child was removed; the new Tirta Gangga photo has the child covered).
- [ ] Optional static map image of Amed.

## Technical
- [ ] Set the real domain: `SITE_URL` when building (sitemap, robots, canonical, Open Graph all use `https://example.com` until then).
- [ ] Which language comes first (French or German)?
- [ ] Re-run Lighthouse after real photos are added.

**Photos received but not placed (location unconfirmed, waiting for the owner):** a mirror-water gate with stairs and a man in a sarong, a rice-terrace view under a thatch roof, a rice-field hut, a diver at a coral-covered wreck, and a snorkeler with a sea turtle. Adult guests in the Besakih stairs and Ujung photos need consent.
