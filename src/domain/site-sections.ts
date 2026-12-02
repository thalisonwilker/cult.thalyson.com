// src/domain/site-sections.ts — mapa de navegação do site e agrupamento das categorias (spec 0018).
// Domínio puro: sem framework nem I/O.

export interface NavSection {
  id: string;
  label: string;
  /** Classe do ícone Font Awesome 6 (estilo solid). */
  icon: string;
}

/** Ordem da navegação principal (a mesma ordem das seções na Home). */
export const NAV_SECTIONS: NavSection[] = [
  { id: 'inicio', label: 'Início', icon: 'fa-house' },
  { id: 'musica', label: 'Música', icon: 'fa-music' },
  { id: 'cinema', label: 'Cinema', icon: 'fa-film' },
  { id: 'arte', label: 'Arte', icon: 'fa-palette' },
  { id: 'culinaria', label: 'Culinária', icon: 'fa-utensils' },
  { id: 'cultura', label: 'Cultura', icon: 'fa-landmark' },
  { id: 'sobre', label: 'Sobre', icon: 'fa-user' },
  { id: 'publicacoes', label: 'Textos', icon: 'fa-newspaper' },
];

/** Ids das seções da Home, de cima para baixo, usados para saber onde o leitor está. */
export const SPY_IDS = [
  'inicio',
  'paixao',
  'rolando',
  'musica',
  'cinema',
  'arte',
  'culinaria',
  'cultura',
  'sobre',
  'publicacoes',
];

/** Seções da Home que não têm item próprio no menu contam como "Início". */
export const SPY_TO_NAV: Record<string, string> = {
  paixao: 'inicio',
  rolando: 'inicio',
};

export const POST_GROUPS = ['Música', 'Cinema', 'Arte', 'Cultura', 'Culinária'] as const;
export type PostGroup = (typeof POST_GROUPS)[number];

const CATEGORY_TO_GROUP: Record<string, PostGroup> = {
  musica: 'Música',
  cinema: 'Cinema',
  artes: 'Arte',
  arte: 'Arte',
  patrimonio: 'Cultura',
  cultura: 'Cultura',
  ensaios: 'Cultura',
  literatura: 'Cultura',
  gastronomia: 'Culinária',
  culinaria: 'Culinária',
};

const GROUP_SECTION: Record<PostGroup, string> = {
  'Música': 'musica',
  Cinema: 'cinema',
  Arte: 'arte',
  Cultura: 'cultura',
  'Culinária': 'culinaria',
};

const GROUP_ICON: Record<PostGroup, string> = {
  'Música': 'fa-music',
  Cinema: 'fa-film',
  Arte: 'fa-palette',
  Cultura: 'fa-landmark',
  'Culinária': 'fa-utensils',
};

/** Cores do selo de cada grupo (fundo, texto). */
export const GROUP_COLORS: Record<PostGroup, { bg: string; fg: string }> = {
  'Música': { bg: '#A64032', fg: '#F4E9D7' },
  Cinema: { bg: '#2D4A7A', fg: '#F4E9D7' },
  Arte: { bg: '#F2BB38', fg: '#161411' },
  Cultura: { bg: '#F4E9D7', fg: '#245747' },
  'Culinária': { bg: '#8A4A12', fg: '#F4E9D7' },
};

/** Informa se o slug de categoria do frontmatter é um dos conhecidos pelo site. */
export function isKnownCategory(category: string): boolean {
  return Object.prototype.hasOwnProperty.call(CATEGORY_TO_GROUP, category.trim().toLowerCase());
}

/** Traduz o slug de categoria do frontmatter para o grupo exibido no site. */
export function categoryGroup(category: string): PostGroup {
  return CATEGORY_TO_GROUP[category.trim().toLowerCase()] ?? 'Cultura';
}

/** Id da seção da Home que corresponde a um grupo (ex.: Música → "musica"). */
export function groupSectionId(group: PostGroup): string {
  return GROUP_SECTION[group];
}

/** Classe do ícone Font Awesome 6 de um grupo. */
export function groupIcon(group: PostGroup): string {
  return GROUP_ICON[group];
}

/** Item do menu que representa uma seção da Home (seções sem item próprio contam como "Início"). */
export function navKeyForSection(sectionId: string): string {
  return SPY_TO_NAV[sectionId] ?? sectionId;
}

/** Rótulo do item de menu com esse id (cai em "Início" se o id for desconhecido). */
export function navLabel(navKey: string): string {
  return (NAV_SECTIONS.find((s) => s.id === navKey) ?? NAV_SECTIONS[0]).label;
}

/**
 * Descobre a seção da Home em que o leitor está: a última cujo topo já passou da linha de leitura.
 * `tops` deve vir na ordem de rolagem da página (sem a seção "inicio", que é o ponto de partida).
 */
export function resolveActiveSection(tops: { id: string; top: number }[], threshold: number): string {
  let current = 'inicio';
  for (const { id, top } of tops) {
    if (top <= threshold) current = id;
  }
  return current;
}

/** Fração (0 a 1) da página já rolada. Página sem rolagem conta como 0. */
export function scrollProgress(scrollTop: number, maxScroll: number): number {
  if (!(maxScroll > 0)) return 0;
  return Math.min(1, Math.max(0, scrollTop / maxScroll));
}

/** Metade da largura estimada da etiqueta da seção, em px, para manter o texto dentro do rio. */
export function labelHalfWidthPx(label: string): number {
  return (label.length * 8.2 + 20) / 2;
}

export interface PageContext {
  kind: 'home' | 'post' | 'other';
  /** Item do menu que deve aparecer marcado nessa página (null = nenhum). */
  navKey: string | null;
  /** Texto da etiqueta sobre o barquinho quando a página não é a Home. */
  label: string;
}

/** Interpreta o caminho atual (já sem basePath) para saber onde o leitor está. */
export function pageContext(pathname: string): PageContext {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) return { kind: 'home', navKey: 'inicio', label: navLabel('inicio') };
  if (segments.length === 2 && isKnownCategory(segments[0])) {
    const group = categoryGroup(segments[0]);
    return { kind: 'post', navKey: groupSectionId(group), label: group };
  }
  return { kind: 'other', navKey: null, label: 'Fora da rota' };
}
