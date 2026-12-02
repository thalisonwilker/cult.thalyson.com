// src/domain/post-filter.ts — busca, filtro por grupo e paginação da lista "Últimas publicações" (spec 0018).

export const ALL_GROUPS = 'Tudo';

/** Tira acentos e caixa para comparar texto sem se importar com "Círio" ou "cirio". */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase();
}

export function filterPosts<T extends { title: string; group: string }>(
  posts: T[],
  group: string,
  query: string
): T[] {
  const q = normalizeText(query.trim());
  return posts.filter((post) => {
    if (group !== ALL_GROUPS && post.group !== group) return false;
    if (!q) return true;
    return normalizeText(`${post.title} ${post.group}`).includes(q);
  });
}

export function paginate<T>(items: T[], page: number, perPage: number): { items: T[]; page: number; pages: number } {
  const pages = Math.max(1, Math.ceil(items.length / perPage));
  const current = Math.min(Math.max(1, Math.floor(page) || 1), pages);
  return { items: items.slice((current - 1) * perPage, current * perPage), page: current, pages };
}

/** Frase que resume o resultado da busca, lida por leitores de tela (ex.: `2 textos em Música`). */
export function resultsLabel(count: number, group: string, query: string): string {
  const q = query.trim();
  let label = `${count} ${count === 1 ? 'texto' : 'textos'}`;
  if (group !== ALL_GROUPS) label += ` em ${group}`;
  if (q) label += ` com "${q}"`;
  return label;
}
