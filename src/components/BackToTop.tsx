'use client';

import React, { useEffect, useState } from 'react';

/** Botão "Topo": aparece depois de rolar um pouco e leva de volta ao começo da página. */
export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const goTop = () => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <button className="btn totop" type="button" onClick={goTop} aria-label="Voltar ao topo">
      <i className="fa-solid fa-arrow-up" aria-hidden="true" />
      Topo
    </button>
  );
}
