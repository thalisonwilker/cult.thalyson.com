'use client';

import React, { useState } from 'react';

/** Compartilhar um texto: copiar o link ou mandar pelo WhatsApp. */
export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [status, setStatus] = useState('');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setStatus('Link copiado.');
    } catch {
      setStatus('Não deu para copiar. Copie o endereço na barra do navegador.');
    }
    window.setTimeout(() => setStatus(''), 4000);
  };

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`;

  return (
    <div className="share">
      <p className="fr">
        <i className="fa-solid fa-share-nodes" aria-hidden="true" />
        Compartilhe
      </p>
      <button className="btn btn--ghost" type="button" onClick={copy}>
        <i className="fa-solid fa-link" aria-hidden="true" />
        Copiar link
      </button>
      <a className="btn btn--ghost" href={whatsapp} target="_blank" rel="noopener noreferrer">
        <i className="fa-brands fa-whatsapp" aria-hidden="true" />
        WhatsApp<span className="sr"> (abre em nova aba)</span>
      </a>
      <span className="share__status" role="status">
        {status}
      </span>
    </div>
  );
}
