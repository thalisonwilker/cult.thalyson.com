// src/domain/site.ts — constantes públicas do site (spec 0018).

export const SITE_URL = 'https://cult.thalyson.com';
export const SITE_NAME = 'CULT';
export const SITE_TAGLINE = 'Da nossa terra, do nosso jeito.';
export const SITE_DESCRIPTION =
  'Música, cinema, arte, cultura e culinária do Pará, principalmente de Belém. Um cantinho para falar das coisas que fazem do Pará um lugar tão singular.';

/** Monta a URL absoluta de um caminho do site (usado em OpenGraph, sitemap e JSON-LD). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_URL}${clean}`;
}
