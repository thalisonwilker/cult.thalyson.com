// src/domain/adjacent.ts — texto mais recente e mais antigo em relação ao atual (spec 0018).

/**
 * Recebe os textos ordenados do mais recente para o mais antigo e devolve os vizinhos do `slug`.
 * `newer` é o texto publicado depois; `older` é o publicado antes. Slug inexistente → ambos nulos.
 */
export function adjacentEssays<T extends { slug: string }>(
  sortedNewestFirst: T[],
  slug: string
): { newer: T | null; older: T | null } {
  const index = sortedNewestFirst.findIndex((e) => e.slug === slug);
  if (index === -1) return { newer: null, older: null };
  return {
    newer: index > 0 ? sortedNewestFirst[index - 1] : null,
    older: index < sortedNewestFirst.length - 1 ? sortedNewestFirst[index + 1] : null,
  };
}
