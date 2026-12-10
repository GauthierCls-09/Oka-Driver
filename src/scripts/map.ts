// Lazy tours map: loads Leaflet (self-hosted) only when the map is near the screen.
type Place = { name: string; lat: number | null; lng: number | null; approx?: boolean };
type Tour = { slug: string; name: string; tags: string[]; stops: string[][] };

const box = document.querySelector<HTMLElement>('[data-map]');
const dataEl = document.getElementById('map-data');
if (box && dataEl) {
  const data = JSON.parse(dataEl.textContent || '{}') as { mode: string; hub: Place; places: Record<string, Place>; tours: Tour[]; active: string | null };
  const canvas = box.querySelector<HTMLElement>('.map-canvas')!;
  let L: any, map: any;
  let ready: Promise<void> | null = null;
  let hovered: string | null = null;
  let pinned: string | null = data.active;
  let visible = new Set(data.tours.map((t) => t.slug));
  const dots: Record<string, any> = {};
  let overlay: any[] = [];
  let hubMarker: any;

  const loadLeaflet = () => new Promise<void>((resolve, reject) => {
    if ((window as any).L) return resolve();
    const s = document.createElement('script');
    s.src = import.meta.url.replace(/[^/]*$/, '') + '../vendor/leaflet/leaflet.js'; s.onload = () => resolve(); s.onerror = reject;
    document.head.appendChild(s);
  });
  const has = (p: Place) => typeof p.lat === 'number' && typeof p.lng === 'number';
  const ll = (id: string): [number, number] | null => { const p = data.places[id]; return p && has(p) ? [p.lat as number, p.lng as number] : null; };
  const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

  function placeIdsFor(slugs: Set<string>) {
    const ids = new Set<string>();
    data.tours.filter((t) => slugs.has(t.slug)).forEach((t) => t.stops.flat().forEach((id) => ids.add(id)));
    return ids;
  }

  function popupHtml(id: string) {
    const p = data.places[id];
    const used = data.tours.filter((t) => t.stops.flat().includes(id));
    const links = data.mode === 'overview'
      ? '<div class="pop-tours">' + used.map((t) => `<a href="/east-bali-tours/${t.slug}/">${esc(t.name)}</a>`).join('') + '</div>' : '';
    return `<strong>${esc(p.name)}</strong>${p.approx ? '<br><span class="pop-approx">Approximate location</span>' : ''}${links}`;
  }

  function drawBase() {
    Object.values(dots).forEach((m) => m.remove());
    const ids = placeIdsFor(visible);
    ids.forEach((id) => {
      const c = ll(id); if (!c) return;
      const icon = L.divIcon({ className: 'pin-wrap', html: '<span class="pin-dot"></span>', iconSize: [18, 18], iconAnchor: [9, 9] });
      const m = L.marker(c, { icon, keyboard: true, title: data.places[id].name, riseOnHover: true }).addTo(map);
      m.bindTooltip(esc(data.places[id].name), { direction: 'top', offset: [0, -8] });
      m.bindPopup(popupHtml(id));
      dots[id] = m;
    });
    if (hubMarker) hubMarker.remove();
    const h = data.hub;
    hubMarker = L.marker([h.lat, h.lng], { icon: L.divIcon({ className: 'pin-wrap', html: '<span class="pin-hub">Amed</span>', iconSize: [64, 30], iconAnchor: [32, 15] }), keyboard: false, zIndexOffset: 500 }).addTo(map);
  }

  function clearRoute() { overlay.forEach((l) => l.remove()); overlay = []; }

  function select(slug: string | null, fit = true) {
    clearRoute();
    const tour = slug ? data.tours.find((t) => t.slug === slug) : null;
    const inRoute = new Set<string>(tour ? tour.stops.flat() : []);
    Object.entries(dots).forEach(([id, m]) => { m.setOpacity(!tour || inRoute.has(id) ? 1 : 0.25); if (tour && inRoute.has(id)) m.getElement()?.classList.add('is-hidden-dot'); else m.getElement()?.classList.remove('is-hidden-dot'); });
    const pts: [number, number][] = [];
    if (tour) {
      const hub: [number, number] = [data.hub.lat as number, data.hub.lng as number];
      const path: [number, number][] = [hub];
      tour.stops.forEach((opts, i) => {
        opts.forEach((id, k) => {
          const c = ll(id); if (!c) return;
          const html = `<span class="pin-num${k > 0 ? ' alt' : ''}">${i + 1}</span>`;
          const m = L.marker(c, { icon: L.divIcon({ className: 'pin-wrap', html, iconSize: [30, 30], iconAnchor: [15, 15] }), zIndexOffset: 800, title: data.places[id].name }).addTo(map);
          m.bindTooltip(esc(data.places[id].name) + (opts.length > 1 ? ' (your choice)' : ''), { direction: 'top', offset: [0, -12] });
          m.bindPopup(popupHtml(id));
          overlay.push(m); pts.push(c);
          if (k === 0) path.push(c);
        });
      });
      path.push(hub);
      overlay.push(L.polyline(path, { color: '#ffb627', weight: 4, dashArray: '2 9', lineCap: 'round', opacity: 1 }).addTo(map));
      overlay.push(L.polyline(path, { color: '#071f33', weight: 7, opacity: 0.18, lineCap: 'round' }).addTo(map).bringToBack());
      pts.push(hub);
    }
    if (fit) {
      const all = pts.length ? pts : Object.keys(dots).map((id) => ll(id)).filter(Boolean) as [number, number][];
      all.push([data.hub.lat as number, data.hub.lng as number]);
      map.fitBounds(L.latLngBounds(all), { padding: [40, 40], maxZoom: 13 });
    }
    document.querySelectorAll<HTMLElement>('.tour-card').forEach((c) => c.classList.toggle('is-active', !!slug && c.dataset.tour === slug));
  }

  async function init() {
    if (ready) return ready;
    ready = (async () => {
      await loadLeaflet(); L = (window as any).L;
      map = L.map(canvas, { zoomControl: true, scrollWheelZoom: false, dragging: !(L.Browser.mobile && data.mode === 'detail'), tap: false, minZoom: 8, maxZoom: 16 }).setView([-8.4, 115.6], 10);
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 18, attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors' }).addTo(map);
      drawBase();
      select(pinned ?? null);
      (window as any).__tourMap = map;
    })();
    return ready;
  }

  const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { init(); io.disconnect(); } }, { rootMargin: '300px' });
  io.observe(box);

  // Overview interactions
  const cards = document.querySelectorAll<HTMLElement>('.tour-card');
  cards.forEach((c) => {
    const slug = c.dataset.tour!;
    c.addEventListener('mouseenter', () => { hovered = slug; init().then(() => select(slug)); });
    c.addEventListener('mouseleave', () => { hovered = null; init().then(() => select(pinned)); });
    c.addEventListener('focusin', () => { hovered = slug; init().then(() => select(slug)); });
  });
  document.querySelectorAll<HTMLButtonElement>('[data-show-map]').forEach((b) => b.addEventListener('click', () => {
    pinned = b.dataset.showMap!;
    document.querySelector('.tours-split')?.classList.add('map-open');
    document.querySelector('.map-toggle')?.setAttribute('aria-pressed', 'true');
    syncToggleLabel();
    init().then(() => { map.invalidateSize(); select(pinned); });
  }));

  // Filters
  const chips = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const count = document.querySelector<HTMLElement>('[data-count]');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    const f = chip.dataset.filter!;
    visible = new Set<string>();
    cards.forEach((c) => {
      const show = f === 'all' || (c.dataset.tags || '').split('|').includes(f);
      c.hidden = !show; if (show) visible.add(c.dataset.tour!);
    });
    if (count) count.textContent = `${visible.size} ${visible.size === 1 ? 'tour' : 'tours'}`;
    pinned = null;
    init().then(() => { drawBase(); select(null); });
  }));

  // Mobile map / list toggle
  const toggle = document.querySelector<HTMLButtonElement>('.map-toggle');
  const split = document.querySelector<HTMLElement>('.tours-split');
  function syncToggleLabel() {
    if (!toggle || !split) return;
    const open = split.classList.contains('map-open');
    toggle.querySelector('span')!.textContent = open ? 'Show list' : 'Show map';
    toggle.setAttribute('aria-pressed', String(open));
  }
  toggle?.addEventListener('click', () => {
    split!.classList.toggle('map-open'); syncToggleLabel();
    init().then(() => setTimeout(() => { map.invalidateSize(); select(pinned); }, 50));
  });
}
