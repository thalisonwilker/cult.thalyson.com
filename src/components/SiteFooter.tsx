import React from 'react';
import Link from 'next/link';
import { withBasePath } from '../domain/routes';
import { SITE_TAGLINE } from '../domain/site';
import { NAV_SECTIONS } from '../domain/site-sections';

/** Rodapé com o mapa do site, quem escreve e os créditos. */
export default function SiteFooter() {
  const year = new Date().getFullYear();
  const isDev = process.env.NODE_ENV !== 'production';

  return (
    <footer className="ftr">
      <svg className="ftr__band" aria-hidden="true" focusable="false" width="100%" height="40">
        <rect width="100%" height="40" fill="url(#az)" />
      </svg>

      <div className="ftr__grid">
        <div className="ftr__brand">
          <img
            src={withBasePath('/images/cult-logo.png')}
            alt="CULT.thalyson.com"
            width={520}
            height={290}
          />
          <p>Um cantinho da internet dedicado às coisas que fazem do Pará um lugar tão singular.</p>
          <p className="fr">{SITE_TAGLINE}</p>
        </div>

        <nav className="ftr__col" aria-label="Mapa do site">
          <h2 className="fr">Mapa do site</h2>
          <ul className="ftr__list">
            {NAV_SECTIONS.map((item) => (
              <li key={item.id}>
                <Link href={item.id === 'inicio' ? '/' : `/#${item.id}`}>
                  <i className={`fa-solid ${item.icon}`} aria-hidden="true" />
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ftr__col">
          <h2 className="fr">Sobre o autor</h2>
          <p>Thalyson Wilker, de Belém. Curioso e apaixonado pela própria terra.</p>
          <p>
            <a className="lnk" href="https://tech.thalyson.com/" target="_blank" rel="noopener noreferrer">
              tech.thalyson.com<span className="sr"> (abre em nova aba)</span>
            </a>
          </p>
          <p>Redes sociais: em breve.</p>
        </div>

        <div className="ftr__col">
          <h2 className="fr">Créditos e privacidade</h2>
          <p>As ilustrações desta página foram feitas para o CULT. Fotos entram sempre com crédito.</p>
          <p>Política de privacidade: página em preparo.</p>
        </div>
      </div>

      <div className="ftr__legal">
        <p>
          © {year} CULT. Direto de Belém.
          {isDev && (
            <a href="http://localhost:3001/admin/" className="dev-admin-link" title="Painel administrativo local (só em desenvolvimento)">
              Painel Admin [DEV]
            </a>
          )}
        </p>
      </div>
    </footer>
  );
}
