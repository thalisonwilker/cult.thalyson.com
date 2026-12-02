import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const read = (file: string) => fs.readFileSync(path.join(root, file), 'utf-8');

function sourceFiles(dir: string): string[] {
  const out: string[] = [];
  for (const name of fs.readdirSync(path.join(root, dir))) {
    const rel = path.join(dir, name);
    if (fs.statSync(path.join(root, rel)).isDirectory()) out.push(...sourceFiles(rel));
    else if (rel.endsWith('.tsx')) out.push(rel);
  }
  return out;
}

// Componentes e páginas do template atual (os componentes do template anterior ficam de fora).
const TEMPLATE_FILES = [
  ...sourceFiles('app'),
  'src/components/SiteHeader.tsx',
  'src/components/SiteFooter.tsx',
  'src/components/PostFinder.tsx',
  'src/components/PostTOC.tsx',
  'src/components/ShareButtons.tsx',
  'src/components/BackToTop.tsx',
];

describe('Template do CULT — 0018: aceite estático', () => {
  it('AC-9: todo ícone usa Font Awesome 6 (fa-solid ou fa-brands) e é decorativo para leitores de tela', () => {
    let icons = 0;
    for (const file of TEMPLATE_FILES) {
      const source = read(file);
      for (const match of source.matchAll(/<i\s[^>]*>/g)) {
        const tag = match[0];
        if (!tag.includes('fa-')) continue;
        icons += 1;
        expect(tag, `${file}: ${tag}`).toMatch(/fa-(solid|brands)/);
        const hidden = tag.includes('aria-hidden="true"') || source.slice(Math.max(0, (match.index ?? 0) - 160), match.index).includes('aria-hidden="true"');
        expect(hidden, `${file}: ícone sem aria-hidden: ${tag}`).toBe(true);
      }
    }
    expect(icons).toBeGreaterThan(20);
  });

  it('AC-9: a folha do Font Awesome 6 continua carregada no layout', () => {
    expect(read('app/layout.tsx')).toMatch(/font-awesome\/6\.\d+\.\d+\/css\/all\.min\.css/);
  });

  it('AC-10: o layout tem link "Pular para o conteúdo" que leva ao <main id="conteudo">', () => {
    const layout = read('app/layout.tsx');
    expect(layout).toContain('Pular para o conteúdo');
    expect(layout).toContain('href="#conteudo"');
    expect(layout).toContain('id="conteudo"');
  });

  it('AC-10: o CSS mostra foco visível, respeita movimento reduzido e dá 44px de altura aos alvos de toque', () => {
    const css = read('src/styles/cult.css');
    expect(css).toContain(':focus-visible');
    expect(css).toContain('prefers-reduced-motion: reduce');
    for (const selector of ['.btn', '.chip', '.nl', '.mrow']) {
      const rule = new RegExp(`\\${selector}\\s*\\{[^}]*min-height:\\s*(\\d+)px`).exec(css);
      expect(rule, `${selector} sem min-height`).not.toBeNull();
      expect(Number(rule?.[1])).toBeGreaterThanOrEqual(44);
    }
  });

  it('AC-10: o rio com o barquinho é escondido de leitores de tela', () => {
    expect(read('src/components/Rabeta.tsx')).toContain('aria-hidden="true"');
  });

  it('AC-8: a página de texto continua sendo gerada por categoria e slug', () => {
    const page = read('app/[category]/[slug]/page.tsx');
    expect(page).toContain('generateStaticParams');
    expect(page).toContain('alternates: { canonical: path }');
    expect(page).toContain('application/ld+json');
  });

  it('AC-11: o site público não tem rota de admin nem de editor', () => {
    expect(fs.existsSync(path.join(root, 'app/admin'))).toBe(false);
    expect(fs.existsSync(path.join(root, 'app/editor'))).toBe(false);
    expect(read('next.config.mjs')).toContain("output: 'export'");
    if (fs.existsSync(path.join(root, 'out'))) {
      expect(fs.existsSync(path.join(root, 'out/admin'))).toBe(false);
    }
  });
});
