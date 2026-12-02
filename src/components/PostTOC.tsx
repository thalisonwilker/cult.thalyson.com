'use client';

import React, { useEffect, useState } from 'react';
import type { TocItem } from '../domain/toc';

/** Índice "Neste texto": mostra os títulos do post e marca o trecho que a pessoa está lendo. */
export default function PostTOC({ items }: { items: TocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');
  const [open, setOpen] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(max-width: 960px)').matches) setOpen(false);
  }, []);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      let current = items[0]?.id ?? '';
      for (const item of items) {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= 170) current = item.id;
      }
      setActive(current);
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
  }, [items]);

  return (
    <details className="toc" open={open} onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary className="fr">
        <i className="fa-solid fa-list" aria-hidden="true" />
        Neste texto
        <i className="fa-solid fa-chevron-down toc__chev" aria-hidden="true" />
      </summary>
      <nav aria-label="Neste texto">
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={item.id === active ? 'is-on' : undefined}
                aria-current={item.id === active ? 'location' : undefined}
              >
                {item.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
