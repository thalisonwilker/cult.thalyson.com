'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ALL_GROUPS, filterPosts, paginate, resultsLabel } from '../domain/post-filter';
import { POST_GROUPS, groupIcon } from '../domain/site-sections';

export interface FinderPost {
  slug: string;
  title: string;
  url: string;
  group: string;
  icon: string;
  bg: string;
  fg: string;
  date: string;
  cover?: string;
  coverPosition?: string;
}

const PER_PAGE = 6;
const FILTERS: string[] = [ALL_GROUPS, ...POST_GROUPS];

function filterIcon(filter: string): string {
  return filter === ALL_GROUPS ? 'fa-bars' : groupIcon(filter as (typeof POST_GROUPS)[number]);
}

/** Lista de textos com filtro por categoria, busca e páginas. */
export default function PostFinder({ posts }: { posts: FinderPost[] }) {
  const [group, setGroup] = useState<string>(ALL_GROUPS);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);

  const matches = filterPosts(posts, group, query);
  const view = paginate(matches, page, PER_PAGE);

  const clear = () => {
    setGroup(ALL_GROUPS);
    setQuery('');
    setPage(1);
  };

  return (
    <div className="finder">
      <div className="finder__chips" role="group" aria-label="Filtrar por categoria">
        {FILTERS.map((filter) => (
          <button
            key={filter}
            className="chip"
            type="button"
            aria-pressed={group === filter}
            onClick={() => {
              setGroup(filter);
              setPage(1);
            }}
          >
            <i className={`fa-solid ${filterIcon(filter)}`} aria-hidden="true" />
            {filter}
          </button>
        ))}
      </div>

      <div className="search" role="search">
        <i className="fa-solid fa-magnifying-glass" aria-hidden="true" />
        <label className="sr" htmlFor="busca-textos">
          Buscar nos textos do CULT
        </label>
        <input
          id="busca-textos"
          type="search"
          value={query}
          placeholder="Buscar música, filme, comida…"
          onChange={(event) => {
            setQuery(event.target.value);
            setPage(1);
          }}
        />
      </div>

      <p className="finder__count" role="status">
        {resultsLabel(matches.length, group, query)}
      </p>

      <ul className="finder__list">
        {view.items.map((post) => (
          <li key={post.slug}>
            <Link className="prow" href={post.url}>
              <span className="prow__thumb" aria-hidden="true" style={{ background: post.bg, color: post.fg }}>
                {post.cover ? (
                  <img
                    src={post.cover}
                    alt=""
                    loading="lazy"
                    style={post.coverPosition ? { objectPosition: post.coverPosition } : undefined}
                  />
                ) : (
                  <i className={`fa-solid ${post.icon}`} aria-hidden="true" />
                )}
              </span>
              <span className="prow__t">
                <strong>{post.title}</strong>
                <span>
                  <i className={`fa-solid ${post.icon}`} aria-hidden="true" />
                  {post.group}
                  <span aria-hidden="true">·</span>
                  {post.date}
                </span>
              </span>
              <span className="prow__go" aria-hidden="true">
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </span>
            </Link>
          </li>
        ))}
      </ul>

      {matches.length === 0 && (
        <div className="empty">
          <p className="fr">Égua, não achei nada por aqui.</p>
          <p>Tente outra palavra ou volte para Tudo. Se for uma categoria nova, o texto ainda está a caminho.</p>
          <button className="btn" type="button" onClick={clear}>
            Limpar busca e filtros
          </button>
        </div>
      )}

      {view.pages > 1 && (
        <div className="pager">
          <button className="btn" type="button" disabled={view.page <= 1} onClick={() => setPage(view.page - 1)}>
            <i className="fa-solid fa-arrow-left" aria-hidden="true" />
            Anterior
          </button>
          <span>
            Página {view.page} de {view.pages}
          </span>
          <button
            className="btn"
            type="button"
            disabled={view.page >= view.pages}
            onClick={() => setPage(view.page + 1)}
          >
            Próxima
            <i className="fa-solid fa-arrow-right" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
