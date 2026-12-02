import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import {
  NAV_SECTIONS,
  SPY_IDS,
  SPY_TO_NAV,
  POST_GROUPS,
  categoryGroup,
  groupSectionId,
  groupIcon,
  isKnownCategory,
  navKeyForSection,
  navLabel,
  resolveActiveSection,
  scrollProgress,
  labelHalfWidthPx,
  pageContext,
} from './site-sections';

describe('site-sections — 0018: navegação e agrupamento', () => {
  it('AC-1: o menu tem ids únicos e todos aparecem na ordem de rolagem da Home', () => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(SPY_IDS).toContain(id);
    const order = ids.map((id) => SPY_IDS.indexOf(id));
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });

  it('AC-1: seções da Home sem item de menu apontam para um item existente', () => {
    const ids = NAV_SECTIONS.map((s) => s.id);
    for (const [spy, nav] of Object.entries(SPY_TO_NAV)) {
      expect(SPY_IDS).toContain(spy);
      expect(ids).toContain(nav);
    }
    expect(navKeyForSection('paixao')).toBe('inicio');
    expect(navKeyForSection('musica')).toBe('musica');
  });

  it('AC-1: a seção ativa é a última cujo topo já passou da linha de leitura', () => {
    const tops = [
      { id: 'paixao', top: -200 },
      { id: 'rolando', top: -20 },
      { id: 'musica', top: 380 },
      { id: 'cinema', top: 1100 },
    ];
    expect(resolveActiveSection(tops, 320)).toBe('rolando');
    expect(resolveActiveSection(tops, 400)).toBe('musica');
    expect(resolveActiveSection(tops.map((t) => ({ ...t, top: t.top + 5000 })), 320)).toBe('inicio');
  });

  it('AC-3: progresso da rolagem fica entre 0 e 1 e página sem rolagem vale 0', () => {
    expect(scrollProgress(0, 1000)).toBe(0);
    expect(scrollProgress(500, 1000)).toBe(0.5);
    expect(scrollProgress(1500, 1000)).toBe(1);
    expect(scrollProgress(-30, 1000)).toBe(0);
    expect(scrollProgress(100, 0)).toBe(0);
  });

  it('AC-3: a etiqueta do barquinho cresce com o texto', () => {
    expect(labelHalfWidthPx('Culinária')).toBeGreaterThan(labelHalfWidthPx('Arte'));
  });

  it('AC-1: o rótulo do menu cai em Início quando o id é desconhecido', () => {
    expect(navLabel('musica')).toBe('Música');
    expect(navLabel('nao-existe')).toBe('Início');
  });

  it('AC-2: toda categoria cadastrada cai em um grupo conhecido com seção e ícone', () => {
    const categories = JSON.parse(fs.readFileSync('src/data/categories.json', 'utf8')) as { value: string }[];
    const ids = NAV_SECTIONS.map((s) => s.id);
    for (const c of categories) {
      expect(isKnownCategory(c.value)).toBe(true);
      const group = categoryGroup(c.value);
      expect(POST_GROUPS).toContain(group);
      expect(ids).toContain(groupSectionId(group));
      expect(groupIcon(group)).toMatch(/^fa-/);
    }
  });

  it('AC-2: categorias dos posts atuais mantêm o grupo esperado', () => {
    expect(categoryGroup('musica')).toBe('Música');
    expect(categoryGroup('patrimonio')).toBe('Cultura');
    expect(categoryGroup(' Gastronomia ')).toBe('Culinária');
  });

  it('AC-2: categoria desconhecida cai em Cultura em vez de quebrar', () => {
    expect(isKnownCategory('qualquer-coisa')).toBe(false);
    expect(categoryGroup('qualquer-coisa')).toBe('Cultura');
  });

  it('AC-3: o contexto da página identifica Home, texto e rota desconhecida', () => {
    expect(pageContext('/')).toEqual({ kind: 'home', navKey: 'inicio', label: 'Início' });
    expect(pageContext('/patrimonio/as-14-procissoes-do-cirio-de-nazare/')).toEqual({
      kind: 'post',
      navKey: 'cultura',
      label: 'Cultura',
    });
    expect(pageContext('/musica/festival-lambateria/').navKey).toBe('musica');
    expect(pageContext('/nada/aqui/').kind).toBe('other');
    expect(pageContext('/musica/').kind).toBe('other');
    expect(pageContext('/404/').navKey).toBeNull();
  });
});
