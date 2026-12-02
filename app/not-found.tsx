import React from 'react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="nf">
      <span className="badge" aria-hidden="true">
        <i className="fa-solid fa-anchor" />
      </span>
      <h1 className="dsp">Essa página saiu da rota.</h1>
      <p>
        O endereço que você abriu não existe ou mudou de lugar. Volte para o início e siga pelo menu lá em cima: dá
        para chegar em qualquer seção por ele.
      </p>
      <div className="hero__cta">
        <Link className="btn" href="/">
          <i className="fa-solid fa-house" aria-hidden="true" />
          Voltar ao início
        </Link>
        <Link className="btn btn--ghost" href="/#publicacoes">
          <i className="fa-solid fa-newspaper" aria-hidden="true" />
          Ver os textos
        </Link>
      </div>
    </div>
  );
}
