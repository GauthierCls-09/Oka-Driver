import { waLink, tripMessage, transferMessage, tourMessage, formMessage, formatIDR } from '../lib/wa';

document.documentElement.classList.add('js');

// Mobile menu
const btn = document.querySelector<HTMLButtonElement>('.menu-btn');
const nav = document.getElementById('site-nav');
btn?.addEventListener('click', () => {
  const open = nav!.classList.toggle('open');
  btn.setAttribute('aria-expanded', String(open));
});

// Transfer price finder
document.querySelectorAll<HTMLElement>('[data-finder]').forEach((root) => {
  const sel = root.querySelector<HTMLSelectElement>('[data-dest]')!;
  const out = root.querySelector<HTMLElement>('[data-result]')!;
  const link = root.querySelector<HTMLAnchorElement>('[data-finder-btn]')!;
  const update = () => {
    const opt = sel.selectedOptions[0];
    const dir = (root.querySelector<HTMLInputElement>('input[type=radio]:checked')?.value ?? 'from') as 'from' | 'to';
    if (!sel.value) {
      out.innerHTML = '<small>Pick a destination to see the price per car.</small>';
      link.href = waLink(transferMessage({ direction: dir }));
      return;
    }
    if (sel.value === 'other') {
      out.innerHTML = '<span class="price ask">Ask me for the price</span>';
      link.href = waLink(transferMessage({ direction: dir }));
      return;
    }
    const price = Number(opt.dataset.price);
    const name = opt.dataset.name!;
    out.innerHTML = `<span class="price">${formatIDR(price)}</span><small>per car, ${dir === 'from' ? 'Amed → ' + name : name + ' → Amed'}</small>`;
    link.href = waLink(transferMessage({ name, price, direction: dir }));
  };
  sel.addEventListener('change', update);
  root.querySelectorAll('input[type=radio]').forEach((r) => r.addEventListener('change', update));
  update();
});

// Trip search bar (home page)
document.querySelectorAll<HTMLFormElement>('[data-trip]').forEach((root) => {
  const from = root.querySelector<HTMLInputElement>('[data-from]')!;
  const to = root.querySelector<HTMLInputElement>('[data-to]')!;
  const go = root.querySelector<HTMLAnchorElement>('[data-trip-go]')!;
  const out = root.querySelector<HTMLElement>('[data-trip-result]')!;
  const rates = JSON.parse(root.querySelector('[data-rates]')!.textContent || '[]') as { name: string; price: number }[];
  const limits: Record<string, [number, number]> = { guests: [1, 7], luggage: [0, 10] };
  const val: Record<string, number> = { guests: 2, luggage: 1 };
  const norm = (t: string) => t.trim().toLowerCase();
  const isAmed = (t: string) => norm(t) === 'amed';
  // "Airport / Kuta / Legian" also matches "airport", "kuta" and "legian".
  const find = (t: string) => {
    const n = norm(t); if (!n) return null;
    return rates.find((r) => norm(r.name) === n || r.name.split('/').some((a) => norm(a) === n)) ?? null;
  };
  const price = () => {
    const f = from.value, d = to.value;
    const other = isAmed(f) && !isAmed(d) ? d : isAmed(d) && !isAmed(f) ? f : '';
    return other ? find(other) : null;
  };
  const update = () => {
    const r = price();
    go.href = waLink(tripMessage({ from: from.value.trim(), to: to.value.trim(), price: r?.price, people: val.guests, luggage: val.luggage }));
    if (!to.value.trim() || !from.value.trim()) out.innerHTML = 'Pick where you are going to see the price per car.';
    else if (r) out.innerHTML = `<strong class="price">${formatIDR(r.price)}</strong> per car, same price both ways. Fuel, parking and tolls included.`;
    else out.innerHTML = '<strong class="price ask">Ask me for the price</strong> and I will answer on WhatsApp.';
  };
  // Clear the field on focus so the whole place list shows; restore it if left empty.
  [from, to].forEach((inp) => {
    let before = '', typed = false;
    inp.addEventListener('focus', () => { before = inp.value; typed = false; if (before) inp.placeholder = before; inp.value = ''; });
    inp.addEventListener('input', () => { typed = true; update(); });
    inp.addEventListener('blur', () => { if (!typed && !inp.value.trim()) inp.value = before; update(); });
    inp.addEventListener('change', update);
  });
  root.querySelector('[data-swap]')!.addEventListener('click', () => { [from.value, to.value] = [to.value, from.value]; update(); });
  root.querySelectorAll<HTMLButtonElement>('[data-step]').forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.for!; const [lo, hi] = limits[k];
    val[k] = Math.min(hi, Math.max(lo, val[k] + Number(b.dataset.step)));
    root.querySelector<HTMLElement>(`[data-out="${k}"]`)!.textContent = String(val[k]);
    update();
  }));
  go.addEventListener('click', (e) => {
    const missing = !from.value.trim() ? from : !to.value.trim() ? to : null;
    if (missing) { e.preventDefault(); out.innerHTML = `<strong class="err">Please choose where you are ${missing === from ? 'leaving from' : 'going'}.</strong>`; missing.focus(); }
  });
  root.addEventListener('submit', (e) => e.preventDefault());
  update();
});

// Tour booking buttons with Lempuyang / Lahangan Sweet choice
document.querySelectorAll<HTMLElement>('[data-tour-book]').forEach((root) => {
  const name = root.dataset.name!;
  const label = root.dataset.choiceLabel || '';
  const link = root.querySelector<HTMLAnchorElement>('[data-tour-btn]')!;
  const msg = root.querySelector<HTMLElement>('.pick-msg');
  const radios = root.querySelectorAll<HTMLInputElement>('input[type=radio]');
  const chosen = () => root.querySelector<HTMLInputElement>('input[type=radio]:checked')?.value ?? '';
  radios.forEach((r) => r.addEventListener('change', () => {
    link.href = waLink(tourMessage(name, label, chosen()));
    if (msg) msg.hidden = true;
  }));
  link.addEventListener('click', (e) => {
    if (label && !chosen()) {
      e.preventDefault();
      if (msg) msg.hidden = false;
      radios[0]?.focus();
    }
  });
});

// Booking form -> WhatsApp
document.querySelectorAll<HTMLFormElement>('[data-booking-form]').forEach((form) => {
  const service = form.elements.namedItem('service') as HTMLSelectElement;
  const wrap = form.querySelector<HTMLElement>('[data-choice-wrap]')!;
  const choiceSel = form.elements.namedItem('choice') as HTMLSelectElement;
  const choiceLabel = form.querySelector<HTMLElement>('[data-choice-label]')!;
  const err = form.querySelector<HTMLElement>('[data-form-err]')!;
  service.addEventListener('change', () => {
    err.hidden = true;
    const o = service.selectedOptions[0];
    const choices = (o?.dataset.choices ?? '').split('|').filter(Boolean);
    wrap.hidden = choices.length === 0;
    choiceSel.innerHTML = '';
    if (choices.length) {
      choiceLabel.textContent = o.dataset.choiceLabel || 'Your choice';
      choices.forEach((c) => choiceSel.add(new Option(c, c)));
      choiceSel.insertBefore(new Option('Choose one…', ''), choiceSel.firstChild);
      choiceSel.value = '';
    }
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const hasChoice = !wrap.hidden;
    if (!service.value || (hasChoice && !choiceSel.value)) {
      err.textContent = !service.value ? 'Please choose a service so I know what you want.' : 'Please pick Lempuyang Temple or Lahangan Sweet.';
      err.hidden = false;
      (!service.value ? service : choiceSel).focus();
      return;
    }
    const text = formMessage({
      name: String(d.get('name') ?? ''), service: service.value, choice: hasChoice ? choiceSel.value : '',
      date: String(d.get('date') ?? ''), people: String(d.get('people') ?? ''),
      pickup: String(d.get('pickup') ?? ''), notes: String(d.get('notes') ?? ''),
    });
    const url = waLink(text);
    (form as HTMLFormElement).dataset.lastUrl = url;
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener';
    document.body.appendChild(a); a.click(); a.remove();
  });
});
