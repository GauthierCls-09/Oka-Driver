import { waLink, transferMessage, tourMessage, formMessage, formatIDR } from '../lib/wa';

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
