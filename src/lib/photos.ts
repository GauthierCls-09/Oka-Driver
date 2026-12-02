import type { ImageMetadata } from 'astro';
import site from '../data/site.json';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/photos/*.{jpg,jpeg,png,webp}', { eager: true });

type PhotoEntry = { file: string | null; alt?: string; needed?: string };

export function getPhoto(key: string): { img: ImageMetadata | null; alt: string; needed: string } {
  const entry = (site.photos as Record<string, PhotoEntry>)[key];
  const img = entry?.file ? files[`/src/assets/photos/${entry.file}`]?.default ?? null : null;
  return { img, alt: entry?.alt ?? '', needed: entry?.needed ?? `Photo needed: ${key}` };
}
