import { describe, it, expect } from 'vitest';
import { ALL_GROUPS, filterPosts, normalizeText, paginate, resultsLabel } from './post-filter';

const posts = [
  { title: 'Festival Lambateria 2026 celebra 10 anos de festa', group: 'Música' },
  { title: 'As 14 procissões do Círio de Nazaré', group: 'Cultura' },
  { title: 'Fitinhas do Círio de Nossa Senhora de Nazaré', group: 'Cultura' },
];

describe('post-filter — 0018: lista de publicações', () => {
  it('AC-6: "Tudo" sem busca devolve todos os textos', () => {
    expect(filterPosts(posts, ALL_GROUPS, '')).toHaveLength(3);
  });

  it('AC-6: filtra pelo grupo escolhido', () => {
    expect(filterPosts(posts, 'Cultura', '').map((p) => p.title)).toEqual([posts[1].title, posts[2].title]);
    expect(filterPosts(posts, 'Cinema', '')).toEqual([]);
  });

  it('AC-6: a busca ignora acento e maiúscula', () => {
    expect(filterPosts(posts, ALL_GROUPS, 'cirio')).toHaveLength(2);
    expect(filterPosts(posts, ALL_GROUPS, '  LAMBATERIA ')).toHaveLength(1);
    expect(normalizeText('Círio')).toBe('cirio');
  });

  it('AC-6: busca e grupo combinam', () => {
    expect(filterPosts(posts, 'Música', 'cirio')).toEqual([]);
  });

  it('AC-6: a busca também encontra pelo nome do grupo', () => {
    expect(filterPosts(posts, ALL_GROUPS, 'musica')).toHaveLength(1);
  });

  it('AC-6: pagina em blocos e mantém a página dentro dos limites', () => {
    const items = Array.from({ length: 13 }, (_, i) => i);
    expect(paginate(items, 1, 6)).toEqual({ items: [0, 1, 2, 3, 4, 5], page: 1, pages: 3 });
    expect(paginate(items, 3, 6)).toEqual({ items: [12], page: 3, pages: 3 });
    expect(paginate(items, 99, 6).page).toBe(3);
    expect(paginate(items, 0, 6).page).toBe(1);
    expect(paginate([], 1, 6)).toEqual({ items: [], page: 1, pages: 1 });
  });

  it('AC-6: a frase de resultado usa singular, plural, grupo e busca', () => {
    expect(resultsLabel(1, ALL_GROUPS, '')).toBe('1 texto');
    expect(resultsLabel(3, ALL_GROUPS, '')).toBe('3 textos');
    expect(resultsLabel(2, 'Música', '')).toBe('2 textos em Música');
    expect(resultsLabel(0, 'Cultura', ' círio ')).toBe('0 textos em Cultura com "círio"');
  });
});
