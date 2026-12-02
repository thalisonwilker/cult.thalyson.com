import { describe, it, expect } from 'vitest';
import { adjacentEssays } from './adjacent';

const list = [{ slug: 'c' }, { slug: 'b' }, { slug: 'a' }]; // do mais recente ao mais antigo

describe('adjacent — 0018: navegação entre textos', () => {
  it('AC-5: texto do meio tem vizinho mais novo e mais antigo', () => {
    expect(adjacentEssays(list, 'b')).toEqual({ newer: { slug: 'c' }, older: { slug: 'a' } });
  });

  it('AC-5: o mais recente não tem "newer" e o mais antigo não tem "older"', () => {
    expect(adjacentEssays(list, 'c')).toEqual({ newer: null, older: { slug: 'b' } });
    expect(adjacentEssays(list, 'a')).toEqual({ newer: { slug: 'b' }, older: null });
  });

  it('AC-5: slug desconhecido ou lista de um item devolve nulos', () => {
    expect(adjacentEssays(list, 'x')).toEqual({ newer: null, older: null });
    expect(adjacentEssays([{ slug: 'só' }], 'só')).toEqual({ newer: null, older: null });
  });
});
