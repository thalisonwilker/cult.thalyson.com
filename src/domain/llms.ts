// src/domain/llms.ts — formatação pura dos arquivos llms.txt e llms-full.txt (padrão llmstxt.org).
// Domínio puro: sem framework nem I/O.

import type { Essay } from './essay';
import { formatDate } from './reading-time';
import { getEssayUrl } from './routes';
import { absoluteUrl, SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from './site';
import { categoryGroup, NAV_SECTIONS } from './site-sections';

/** Gera o índice conciso em Markdown para `/llms.txt` (e `/llm.txt`). */
export function buildLlmsTxt(essays: Essay[]): string {
  const lines: string[] = [
    `# ${SITE_NAME} — ${SITE_TAGLINE}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `- Site: ${SITE_URL}`,
    `- Idioma: pt-BR`,
    `- Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    `- Conteúdo completo para LLMs: ${absoluteUrl('/llms-full.txt')}`,
    '',
    '## Seções do site',
    '',
    ...NAV_SECTIONS.map((sec) => `- [${sec.label}](${absoluteUrl(`/#${sec.id}`)})`),
    '',
    '## Publicações',
    '',
  ];

  if (essays.length === 0) {
    lines.push('- Nenhuma publicação disponível no momento.');
  } else {
    for (const essay of essays) {
      const url = absoluteUrl(getEssayUrl(essay.data.category, essay.slug));
      const group = categoryGroup(essay.data.category);
      const date = formatDate(essay.data.pubDate);
      lines.push(
        `- [${essay.data.title}](${url}): ${essay.data.description} (${group} · ${date} · ${essay.readingTimeMinutes} min de leitura)`
      );
    }
  }

  lines.push('');
  return lines.join('\n');
}

/** Gera a versão completa em Markdown com o corpo integral dos textos para `/llms-full.txt`. */
export function buildLlmsFullTxt(essays: Essay[]): string {
  const header: string[] = [
    `# ${SITE_NAME} — ${SITE_TAGLINE}`,
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    `Site: ${SITE_URL}`,
    `Índice resumido: ${absoluteUrl('/llms.txt')}`,
    '',
  ];

  if (essays.length === 0) {
    header.push('Nenhuma publicação disponível no momento.', '');
    return header.join('\n');
  }

  const sections: string[] = [header.join('\n')];

  for (const essay of essays) {
    const url = absoluteUrl(getEssayUrl(essay.data.category, essay.slug));
    const group = categoryGroup(essay.data.category);
    const date = formatDate(essay.data.pubDate);
    const metaLines = [
      `---`,
      '',
      `## ${essay.data.title}`,
      '',
      `- URL: ${url}`,
      `- Categoria: ${group} (${essay.data.category})`,
      ...(essay.data.locality ? [`- Localidade: ${essay.data.locality}`] : []),
      `- Data: ${date}`,
      `- Autor: ${essay.data.author}`,
      `- Tempo de leitura: ${essay.readingTimeMinutes} min`,
      ...(essay.data.tags.length > 0 ? [`- Tags: ${essay.data.tags.join(', ')}`] : []),
      '',
      `> ${essay.data.description}`,
      '',
      essay.body.trim(),
      '',
    ];
    sections.push(metaLines.join('\n'));
  }

  return sections.join('\n');
}
