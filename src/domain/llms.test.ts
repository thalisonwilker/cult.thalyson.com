import { describe, expect, it } from 'vitest';
import type { Essay } from './essay';
import { buildLlmsFullTxt, buildLlmsTxt } from './llms';

function makeEssay(overrides: Partial<Essay> = {}): Essay {
  return {
    slug: 'cirio-de-nazare',
    readingTimeMinutes: 5,
    body: '## A procissão\n\nTexto completo sobre o Círio em Belém.',
    data: {
      title: 'As 14 procissões do Círio',
      description: 'Um guia afetivo pelas romarias de Belém.',
      pubDate: new Date('2026-10-10T12:00:00Z'),
      category: 'patrimonio',
      territory: 'para',
      locality: 'Belém, PA',
      author: 'Thalyson',
      tags: ['cirio', 'belem'],
      draft: false,
      featured: true,
      sources: [],
    },
    ...overrides,
  };
}

describe('llms.txt builders', () => {
  it('gera índice llms.txt com cabeçalho do site, seções e links dos textos', () => {
    const output = buildLlmsTxt([makeEssay()]);

    expect(output).toContain('# CULT — Da nossa terra, do nosso jeito.');
    expect(output).toContain('https://cult.thalyson.com/sitemap.xml');
    expect(output).toContain('https://cult.thalyson.com/llms-full.txt');
    expect(output).toContain('[Música](https://cult.thalyson.com/#musica)');
    expect(output).toContain(
      '- [As 14 procissões do Círio](https://cult.thalyson.com/patrimonio/cirio-de-nazare/): Um guia afetivo pelas romarias de Belém.'
    );
    expect(output).not.toContain('Texto completo sobre o Círio em Belém.');
  });

  it('lida com lista vazia em llms.txt e llms-full.txt', () => {
    expect(buildLlmsTxt([])).toContain('Nenhuma publicação disponível no momento.');
    expect(buildLlmsFullTxt([])).toContain('Nenhuma publicação disponível no momento.');
  });

  it('gera llms-full.txt com metadados e corpo integral dos textos', () => {
    const output = buildLlmsFullTxt([makeEssay()]);

    expect(output).toContain('## As 14 procissões do Círio');
    expect(output).toContain('- URL: https://cult.thalyson.com/patrimonio/cirio-de-nazare/');
    expect(output).toContain('- Categoria: Cultura (patrimonio)');
    expect(output).toContain('- Localidade: Belém, PA');
    expect(output).toContain('- Tags: cirio, belem');
    expect(output).toContain('Texto completo sobre o Círio em Belém.');
  });
});
