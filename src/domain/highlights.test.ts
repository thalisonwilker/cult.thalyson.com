import { describe, it, expect } from 'vitest';
import { pickHighlights } from './highlights';

const e = (slug: string, pubDate: string, featured = false, draft = false) => ({ slug, pubDate, featured, draft });

describe('highlights — 0018: vitrine "Tá rolando por aqui"', () => {
  it('AC-7: destaques vêm primeiro e o resto completa com os mais recentes', () => {
    const items = [e('novo', '2026-10-06'), e('destaque', '2026-10-01', true), e('antigo', '2026-09-01')];
    expect(pickHighlights(items).map((i) => i.slug)).toEqual(['destaque', 'novo', 'antigo']);
  });

  it('AC-7: com 3 destaques ou mais, só eles aparecem (limite de 3)', () => {
    const items = [
      e('a', '2026-10-01', true),
      e('b', '2026-10-02', true),
      e('c', '2026-10-03', true),
      e('d', '2026-10-04', true),
    ];
    expect(pickHighlights(items).map((i) => i.slug)).toEqual(['d', 'c', 'b']);
  });

  it('AC-7: rascunhos nunca entram, nem como complemento', () => {
    const items = [e('rascunho', '2026-10-09', true, true), e('publicado', '2026-10-01')];
    expect(pickHighlights(items).map((i) => i.slug)).toEqual(['publicado']);
  });

  it('AC-7: sem textos a vitrine fica vazia', () => {
    expect(pickHighlights([])).toEqual([]);
  });

  it('AC-7: empate de data desempata por slug', () => {
    const items = [e('b', '2026-10-01'), e('a', '2026-10-01')];
    expect(pickHighlights(items).map((i) => i.slug)).toEqual(['a', 'b']);
  });
});
