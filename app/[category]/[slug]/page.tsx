import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  getAllEssays,
  getEssayBySlug,
  renderMarkdownToHtml,
} from '../../../src/infrastructure/content-repository';
import { normalizeSources } from '../../../src/infrastructure/editor-storage';
import { formatDate } from '../../../src/domain/reading-time';
import { getEssayUrl, withBasePath } from '../../../src/domain/routes';
import { absoluteUrl, SITE_NAME } from '../../../src/domain/site';
import { adjacentEssays } from '../../../src/domain/adjacent';
import { addHeadingAnchors } from '../../../src/domain/toc';
import { categoryGroup, groupIcon, groupSectionId } from '../../../src/domain/site-sections';
import PostTOC from '../../../src/components/PostTOC';
import ShareButtons from '../../../src/components/ShareButtons';

interface PageProps {
  params: Promise<{
    category: string;
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const essays = await getAllEssays();
  return essays.map((essay) => ({
    category: essay.data.category.trim().toLowerCase(),
    slug: essay.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const essay = await getEssayBySlug(slug);

  if (!essay) {
    return { title: 'Texto não encontrado' };
  }

  const path = getEssayUrl(essay.data.category, essay.slug);
  const image = essay.data.coverImage ? absoluteUrl(withBasePath(essay.data.coverImage)) : undefined;

  return {
    title: essay.data.title,
    description: essay.data.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      locale: 'pt_BR',
      siteName: SITE_NAME,
      url: path,
      title: `${essay.data.title} — ${SITE_NAME}`,
      description: essay.data.description,
      publishedTime: essay.data.pubDate.toISOString(),
      authors: [essay.data.author],
      tags: essay.data.tags,
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: `${essay.data.title} — ${SITE_NAME}`,
      description: essay.data.description,
      images: image ? [image] : undefined,
    },
  };
}

export default async function EssayDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const essay = await getEssayBySlug(slug);

  if (!essay) {
    notFound();
  }

  const published = await getAllEssays();
  const { newer, older } = adjacentEssays(published, essay.slug);

  const { html, items } = addHeadingAnchors(await renderMarkdownToHtml(essay.body));
  const sources = normalizeSources(essay.data.sources);
  const isDev = process.env.NODE_ENV !== 'production';

  const group = categoryGroup(essay.data.category);
  const groupLink = `/#${groupSectionId(group)}`;
  const path = getEssayUrl(essay.data.category, essay.slug);
  const showToc = items.length >= 2;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: essay.data.title,
    description: essay.data.description,
    datePublished: essay.data.pubDate.toISOString(),
    author: { '@type': 'Person', name: essay.data.author },
    mainEntityOfPage: absoluteUrl(path),
    ...(essay.data.coverImage ? { image: absoluteUrl(withBasePath(essay.data.coverImage)) } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      <nav className="crumb" aria-label="Você está aqui">
        <ol>
          <li>
            <Link href="/">
              <i className="fa-solid fa-house" aria-hidden="true" />
              Início
            </Link>
            <i className="fa-solid fa-chevron-right sep" aria-hidden="true" />
          </li>
          <li>
            <Link href={groupLink}>
              <i className={`fa-solid ${groupIcon(group)}`} aria-hidden="true" />
              {group}
            </Link>
            <i className="fa-solid fa-chevron-right sep" aria-hidden="true" />
          </li>
          <li>
            <span aria-current="page">{essay.data.title}</span>
          </li>
        </ol>
      </nav>

      <article>
        <header className="post-head">
          <div className="post-head__chips">
            <Link className="chip-static" href={groupLink}>
              <i className={`fa-solid ${groupIcon(group)}`} aria-hidden="true" />
              {group}
            </Link>
            {essay.data.locality && (
              <span className="chip-static">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
                {essay.data.locality}
              </span>
            )}
            {isDev && (
              <a
                className="dev-edit"
                href={`http://localhost:3001/editor/?slug=${essay.slug}`}
                title="Editar esta publicação no editor local (só em desenvolvimento)"
              >
                <i className="fa-solid fa-pen" aria-hidden="true" />
                Editar publicação
              </a>
            )}
          </div>

          <h1 className="dsp">{essay.data.title}</h1>
          <p className="post-lead">{essay.data.description}</p>

          <ul className="meta">
            <li>
              <i className="fa-solid fa-calendar-days" aria-hidden="true" />
              <time dateTime={essay.data.pubDate.toISOString()}>{formatDate(essay.data.pubDate)}</time>
            </li>
            <li>
              <i className="fa-solid fa-clock" aria-hidden="true" />
              {essay.readingTimeMinutes} min de leitura
            </li>
            <li>
              <i className="fa-solid fa-user" aria-hidden="true" />
              Por {essay.data.author}
            </li>
          </ul>

          {essay.data.tags.length > 0 && (
            <div className="tags">
              {essay.data.tags.map((tag) => (
                <span key={tag}>#{tag}</span>
              ))}
            </div>
          )}
        </header>

        {essay.data.coverImage && (
          <div className="cover">
            <div className="cover__frame">
              <img
                src={withBasePath(essay.data.coverImage)}
                alt={`Capa do texto: ${essay.data.title}`}
                style={essay.data.coverImagePosition ? { objectPosition: essay.data.coverImagePosition } : undefined}
              />
            </div>
          </div>
        )}

        <div className={`lay${showToc ? '' : ' lay--solo'}`}>
          {showToc && <PostTOC items={items} />}

          <div className="post-body">
            <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />

            {sources.length > 0 && (
              <section className="sources" aria-labelledby="fontes-t">
                <h2 id="fontes-t" className="fr">
                  <i className="fa-solid fa-book-bookmark" aria-hidden="true" />
                  Fontes e referências
                </h2>
                <ul>
                  {sources.map((source, index) => (
                    <li key={index}>
                      {source.url ? (
                        <a href={source.url} target="_blank" rel="noopener noreferrer">
                          {source.title}
                          <i className="fa-solid fa-arrow-up-right-from-square" aria-hidden="true" />
                          <span className="sr"> (abre em nova aba)</span>
                        </a>
                      ) : (
                        <span>{source.title}</span>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <ShareButtons url={absoluteUrl(path)} title={essay.data.title} />
          </div>
        </div>
      </article>

      <section className="more" aria-labelledby="mais-t">
        <h2 id="mais-t" className="dsp">
          Continue lendo
        </h2>

        {(older || newer) && (
          <div className="pn">
            {older && (
              <Link className="pn__card" href={getEssayUrl(older.data.category, older.slug)}>
                <span className="pn__dir">
                  <i className="fa-solid fa-arrow-left" aria-hidden="true" />
                  Texto anterior
                </span>
                <span className="pn__t">{older.data.title}</span>
                <span className="pn__c">
                  <i className={`fa-solid ${groupIcon(categoryGroup(older.data.category))}`} aria-hidden="true" />
                  {categoryGroup(older.data.category)}
                </span>
              </Link>
            )}
            {newer && (
              <Link className="pn__card pn__card--next" href={getEssayUrl(newer.data.category, newer.slug)}>
                <span className="pn__dir">
                  Próximo texto
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </span>
                <span className="pn__t">{newer.data.title}</span>
                <span className="pn__c">
                  {categoryGroup(newer.data.category)}
                  <i className={`fa-solid ${groupIcon(categoryGroup(newer.data.category))}`} aria-hidden="true" />
                </span>
              </Link>
            )}
          </div>
        )}

        <div className="more__actions">
          <Link className="btn" href="/#publicacoes">
            <i className="fa-solid fa-newspaper" aria-hidden="true" />
            Ver todos os textos
          </Link>
          <Link className="btn btn--ghost" href="/">
            <i className="fa-solid fa-house" aria-hidden="true" />
            Voltar ao início
          </Link>
        </div>
      </section>

      <div className="post-end" />
    </>
  );
}
