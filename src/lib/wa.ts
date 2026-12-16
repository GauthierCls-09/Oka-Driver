import site from '../data/site.json';

export const WA_NUMBER = site.business.whatsappNumber;
export const ELLIPSIS = '…';

export function waLink(text: string): string {
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** "IDR 800,000" — always a comma, never a dot. */
export function formatIDR(n: number): string {
  return 'IDR ' + n.toLocaleString('en-US');
}

const blanks = (labels: string[]) => labels.map((l) => `${l}: ${ELLIPSIS}`).join(' ');

export function transferMessage(opts: { name?: string; price?: number | null; direction?: 'from' | 'to' } = {}): string {
  const { name, price, direction = 'from' } = opts;
  const place = name ?? `${ELLIPSIS} (other destination, please tell me the price)`;
  const route = direction === 'from' ? `from Amed to ${place}` : `from ${place} to Amed`;
  const priceTxt = price ? ` (${formatIDR(price)})` : '';
  return `Hi Oka! I'd like a transfer ${route}${priceTxt}. ${blanks(['Date', 'Time', 'People', 'Luggage', 'Pickup hotel'])}`;
}

export function tripMessage(o: { from?: string; to?: string; price?: number | null; people?: number; luggage?: number }): string {
  const { from, to, price, people, luggage } = o;
  const priceTxt = price ? ` (${formatIDR(price)})` : '';
  const trip = `from ${from || ELLIPSIS} to ${to || ELLIPSIS}${priceTxt}`;
  const bags = luggage === undefined ? ELLIPSIS : String(luggage);
  return `Hi Oka! I'd like a transfer ${trip}. People: ${people ?? ELLIPSIS} Luggage: ${bags} ${blanks(['Date', 'Time', 'Pickup hotel'])}`;
}

export function tourMessage(name: string, choiceLabel?: string | null, choice?: string | null): string {
  const pick = choiceLabel ? ` ${choiceLabel}: ${choice || 'I have not chosen yet'}.` : '';
  return `Hi Oka! I'd like to book the ${name}.${pick} ${blanks(['Date', 'People', 'Pickup hotel'])}`;
}

export function activityMessage(name: string): string {
  return `Hi Oka! I'd like to do this activity: ${name}. Could you tell me the price? ${blanks(['Date', 'People', 'Pickup hotel'])}`;
}

export function activitiesMessage(names: string[]): string {
  return `Hi Oka! I'd like to do these activities: ${names.join(', ')}. Could you tell me the prices? ${blanks(['Date', 'People', 'Pickup hotel'])}`;
}

export function generalMessage(): string {
  return `Hi Oka! I'd like to ask about a ride or a tour. ${blanks(['Date', 'People'])}`;
}

export function formMessage(f: { name: string; service: string; choice?: string; date: string; people: string; pickup: string; notes: string }): string {
  const v = (s: string) => (s && s.trim() ? s.trim() : ELLIPSIS);
  return [
    `Hi Oka! I'd like to book: ${v(f.service)}.`,
    f.choice ? `My choice: ${f.choice}.` : '',
    `Name: ${v(f.name)}`,
    `Date: ${v(f.date)}`,
    `People: ${v(f.people)}`,
    `Pickup hotel/area: ${v(f.pickup)}`,
    `Notes: ${v(f.notes)}`,
  ].filter(Boolean).join('\n');
}
