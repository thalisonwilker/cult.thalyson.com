// src/domain/highlights.ts — textos exibidos em "Tá rolando por aqui" na Home (spec 0018).
import { selectFeatured, type FeaturedCandidate } from './featured';

function timestamp(date: string | Date): number {
  const t = date instanceof Date ? date.getTime() : new Date(date).getTime();
  return Number.isNaN(t) ? 0 : t;
}

/**
 * Escolhe até `max` textos para a vitrine da Home: primeiro os marcados como destaque
 * (regra de `selectFeatured`) e, se faltar, completa com os mais recentes que não são rascunho.
 * Assim a vitrine nunca fica vazia nem meio vazia enquanto houver textos publicados.
 */
export function pickHighlights<T extends FeaturedCandidate>(items: T[], max = 3): T[] {
  const featured = selectFeatured(items, max);
  if (featured.length >= max) return featured;

  const taken = new Set(featured.map((item) => item.slug));
  const rest = items
    .filter((item) => !item.draft && !taken.has(item.slug))
    .sort((a, b) => timestamp(b.pubDate) - timestamp(a.pubDate) || a.slug.localeCompare(b.slug));

  return [...featured, ...rest].slice(0, max);
}
