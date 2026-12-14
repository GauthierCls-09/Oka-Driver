// Tour list filters (theme chips).
const cards = document.querySelectorAll<HTMLElement>('.tour-card');
const chips = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
const count = document.querySelector<HTMLElement>('[data-count]');
chips.forEach((chip) => chip.addEventListener('click', () => {
  chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
  const f = chip.dataset.filter!;
  let n = 0;
  cards.forEach((c) => {
    const show = f === 'all' || (c.dataset.tags || '').split('|').includes(f);
    c.hidden = !show; if (show) n++;
  });
  if (count) count.textContent = `${n} ${n === 1 ? 'tour' : 'tours'}`;
}));
