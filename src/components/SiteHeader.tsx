'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Rabeta from './Rabeta';
import { withBasePath } from '../domain/routes';
import {
  NAV_SECTIONS,
  SPY_IDS,
  navKeyForSection,
  navLabel,
  pageContext,
  resolveActiveSection,
  scrollProgress,
} from '../domain/site-sections';

/** Cabeçalho fixo: logo, menu por seções, e o rio com o barquinho que mostra onde a pessoa está. */
export default function SiteHeader() {
  const pathname = usePathname() ?? '/';
  const ctx = pageContext(pathname);
  const isHome = ctx.kind === 'home';

  const [active, setActive] = useState('inicio');
  const [progress, setProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(Math.round(scrollProgress(window.scrollY, max) * 1000) / 1000);

      if (isHome) {
        const tops = SPY_IDS.filter((id) => id !== 'inicio').map((id) => {
          const el = document.getElementById(id);
          return { id, top: el ? el.getBoundingClientRect().top : Number.POSITIVE_INFINITY };
        });
        setActive(resolveActiveSection(tops, window.innerHeight * 0.4));
      }
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    update();

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [isHome, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const navKey = isHome ? navKeyForSection(active) : ctx.navKey;
  const label = isHome ? navLabel(navKey ?? 'inicio') : ctx.label;

  const hrefFor = (id: string) => {
    if (isHome) return `#${id}`;
    return id === 'inicio' ? '/' : `/#${id}`;
  };
  const currentFor = (id: string) => (navKey === id ? (isHome ? 'location' : 'true') : undefined);

  return (
    <header className="hdr">
      <div className="hdr__row">
        <Link className="hdr__logo" href="/">
          <img
            src={withBasePath('/images/cult-logo.png')}
            alt="CULT.thalyson.com, ir para o início"
            width={520}
            height={290}
          />
        </Link>

        <nav className="nav" aria-label="Seções do site">
          {NAV_SECTIONS.map((item) => (
            <Link
              key={item.id}
              className={`nl${navKey === item.id ? ' is-on' : ''}`}
              href={hrefFor(item.id)}
              aria-current={currentFor(item.id)}
            >
              <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          ref={menuButton}
          className="bur"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="menu-mobile"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i className={`fa-solid ${menuOpen ? 'fa-xmark' : 'fa-bars'}`} aria-hidden="true" />
          {menuOpen ? 'Fechar' : 'Menu'}
        </button>
      </div>

      <Rabeta progress={progress} label={label} />

      {menuOpen && (
        <nav id="menu-mobile" className="mnav" aria-label="Seções do site">
          {NAV_SECTIONS.map((item) => (
            <Link
              key={item.id}
              className={`mrow${navKey === item.id ? ' is-on' : ''}`}
              href={hrefFor(item.id)}
              aria-current={currentFor(item.id)}
              onClick={() => setMenuOpen(false)}
            >
              <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
              {item.label}
              {navKey === item.id && <span className="mrow__here">Você está aqui</span>}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
