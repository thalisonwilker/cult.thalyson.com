import { describe, it, expect } from 'vitest';
import { addHeadingAnchors, slugifyHeading } from './toc';

describe('toc — 0018: índice "Neste texto"', () => {
  it('AC-4: gera slug sem acentos e sem símbolos', () => {
    expect(slugifyHeading('Romaria Rodoviária')).toBe('romaria-rodoviaria');
    expect(slugifyHeading('  Círio de Nazaré! ')).toBe('cirio-de-nazare');
  });

  it('AC-4: adiciona id a cada <h2> e lista os títulos na ordem', () => {
    const { html, items } = addHeadingAnchors('<p>a</p><h2>Traslado dos Carros</h2><p>b</p><h2>Trasladação</h2>');
    expect(items).toEqual([
      { id: 'traslado-dos-carros', text: 'Traslado dos Carros' },
      { id: 'trasladacao', text: 'Trasladação' },
    ]);
    expect(html).toContain('<h2 id="traslado-dos-carros">Traslado dos Carros</h2>');
    expect(html).toContain('<h2 id="trasladacao">Trasladação</h2>');
  });

  it('AC-4: títulos repetidos ganham sufixo e ids existentes são preservados', () => {
    const { html, items } = addHeadingAnchors('<h2>Igual</h2><h2>Igual</h2><h2 id="meu-id">Outro</h2>');
    expect(items.map((i) => i.id)).toEqual(['igual', 'igual-2', 'meu-id']);
    expect(html).toContain('<h2 id="meu-id">Outro</h2>');
  });

  it('AC-4: remove tags internas e decodifica entidades no texto do índice', () => {
    const { items } = addHeadingAnchors('<h2>Fontes &amp; <em>Referências</em></h2>');
    expect(items[0].text).toBe('Fontes & Referências');
  });

  it('AC-4: sem <h2> não há itens e o HTML não muda', () => {
    const input = '<p>só texto</p>';
    const { html, items } = addHeadingAnchors(input);
    expect(items).toEqual([]);
    expect(html).toBe(input);
  });
});
