// src/domain/toc.ts — índice "Neste texto" gerado a partir dos títulos <h2> do post (spec 0018).

export interface TocItem {
  id: string;
  text: string;
}

const ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
  '&nbsp;': ' ',
};

function decodeEntities(text: string): string {
  return text.replace(/&(amp|lt|gt|quot|nbsp|#39);/g, (m) => ENTITIES[m] ?? m);
}

/** Converte um título em um id seguro para âncora (sem acentos, minúsculo, com hífens). */
export function slugifyHeading(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Garante um id em cada <h2> do HTML e devolve a lista de títulos para o índice.
 * Ids repetidos recebem sufixo numérico; ids já existentes no HTML são preservados.
 */
export function addHeadingAnchors(html: string): { html: string; items: TocItem[] } {
  const used = new Map<string, number>();
  const items: TocItem[] = [];

  const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/gi, (match, attrs: string | undefined, inner: string) => {
    const attributes = attrs ?? '';
    const text = decodeEntities(inner.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
    if (!text) return match;

    const existing = /\sid=["']([^"']+)["']/i.exec(attributes);
    let id = existing ? existing[1] : slugifyHeading(text) || 'secao';
    const seen = used.get(id) ?? 0;
    used.set(id, seen + 1);
    if (seen > 0) id = `${id}-${seen + 1}`;

    items.push({ id, text });
    const finalAttrs = existing ? attributes : `${attributes} id="${id}"`;
    return `<h2${finalAttrs}>${inner}</h2>`;
  });

  return { html: out, items };
}
