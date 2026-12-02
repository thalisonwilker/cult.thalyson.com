import React from 'react';
import Link from 'next/link';
import type { Essay } from '../src/domain/essay';
import { pickHighlights } from '../src/domain/highlights';
import { getEssayUrl, withBasePath } from '../src/domain/routes';
import { formatDate } from '../src/domain/reading-time';
import { GROUP_COLORS, categoryGroup, groupIcon } from '../src/domain/site-sections';
import PostFinder, { type FinderPost } from '../src/components/PostFinder';
import Sparkle from '../src/components/Sparkle';

const LAMBATERIA_SLUG = 'festival-lambateria-2026-celebra-10-anos-de-festa-e-os-50-anos-da-lambada';

const PHRASES = [
  'Égua, olha isso!',
  'Que som é esse?',
  'Coisas da nossa terra.',
  'Bora conhecer?',
  'Tem história por trás.',
  'Direto de Belém.',
  'Pra ouvir, assistir e saborear.',
  'Isso é muito Pará.',
];

function toPost(essay: Essay): FinderPost {
  const group = categoryGroup(essay.data.category);
  const colors = GROUP_COLORS[group];
  return {
    slug: essay.slug,
    title: essay.data.title,
    url: getEssayUrl(essay.data.category, essay.slug),
    group,
    icon: groupIcon(group),
    bg: colors.bg,
    fg: colors.fg,
    date: formatDate(essay.data.pubDate),
    cover: essay.data.coverImage ? withBasePath(essay.data.coverImage) : undefined,
    coverPosition: essay.data.coverImagePosition,
  };
}

function Bg({ id }: { id: 'bA' | 'bB' | 'bC' }) {
  return (
    <svg className="sec-bg" aria-hidden="true" focusable="false">
      <use href={`#${id}`} width="100%" height="100%" />
    </svg>
  );
}

function Badge({ icon, variant }: { icon: string; variant?: 'papel' | 'urucum' }) {
  return (
    <span className={`badge${variant ? ` badge--${variant}` : ''}`} aria-hidden="true">
      <i className={`fa-solid ${icon}`} />
    </span>
  );
}

function Track({ n, label, text, href }: { n: number; label: string; text: string; href?: string }) {
  const body = (
    <>
      <span className="row__n">{n}</span>
      <span className="row__t">
        <strong>{label}</strong>
        <span>{text}</span>
      </span>
      {href && (
        <span className="row__go" aria-hidden="true">
          <i className="fa-solid fa-arrow-right" />
        </span>
      )}
    </>
  );

  return (
    <li>
      {href ? (
        <Link className="row row--link" href={href}>
          {body}
          <span className="sr">Ler no CULT</span>
        </Link>
      ) : (
        <div className="row">{body}</div>
      )}
    </li>
  );
}

export default function HomeContent({ essays }: { essays: Essay[] }) {
  const highlights = pickHighlights(
    essays.map((essay) => ({
      ...essay,
      pubDate: essay.data.pubDate,
      draft: essay.data.draft,
      featured: essay.data.featured,
    })),
    3
  ).map(toPost);

  const posts = essays.map(toPost);
  const lambateria = essays.find((essay) => essay.slug === LAMBATERIA_SLUG);
  const lambateriaUrl = lambateria ? getEssayUrl(lambateria.data.category, lambateria.slug) : undefined;

  return (
    <div className="home">
      <section id="inicio" className="sec sec--hero" aria-labelledby="inicio-t">
        <Bg id="bA" />
        <div className="hero">
          <div className="hero__places">
            <Sparkle size={26} />
            <span className="cnd">Belém</span>
            <Sparkle size={26} />
            <span className="cnd">Pará</span>
            <Sparkle size={26} />
          </div>
          <h1 id="inicio-t" className="dsp">
            Tem muita coisa boa acontecendo por aqui.
          </h1>
          <p className="hero__sign fr">— Da nossa terra, do nosso jeito —</p>
          <p className="hero__lead">
            Um cantinho para falar da música que toca nas aparelhagens, dos filmes que contam nossas histórias, das
            artes que ocupam as ruas e dos sabores que fazem a gente lembrar de casa.
          </p>
          <div className="hero__cta">
            <a className="btn" href="#rolando">
              <i className="fa-solid fa-arrow-down" aria-hidden="true" />
              Explorar nossa cultura
            </a>
            <a className="btn btn--ghost" href="#musica">
              <i className="fa-solid fa-music" aria-hidden="true" />
              Ir pra música
            </a>
          </div>
        </div>
      </section>

      <div className="marq">
        <div className="mq" aria-hidden="true">
          {[...PHRASES, ...PHRASES].map((phrase, index) => (
            <span key={index} className="dsp mq__item">
              {phrase}
              <span className="mq__dot" />
            </span>
          ))}
        </div>
      </div>

      <section id="paixao" className="sec sec--paixao" aria-labelledby="paixao-t">
        <Bg id="bC" />
        <div className="wrap wrap--1000">
          <div className="plaque">
            <svg className="plaque__band plaque__band--top" aria-hidden="true" focusable="false" width="100%" height="32">
              <rect width="100%" height="32" fill="url(#az)" />
            </svg>
            <div className="plaque__body">
              <Badge icon="fa-heart" variant="urucum" />
              <h2 id="paixao-t" className="dsp">
                Eu sou apaixonado pelo meu Pará, pela nossa cultura e pelas nossas tradições.
              </h2>
              <div className="plaque__sign">
                <Sparkle color="#A64032" />
                <p className="fr">Site feito por uma paraense que ama o seu Pará.</p>
                <Sparkle color="#A64032" />
              </div>
            </div>
            <svg className="plaque__band plaque__band--bottom" aria-hidden="true" focusable="false" width="100%" height="32">
              <rect width="100%" height="32" fill="url(#az)" />
            </svg>
          </div>
        </div>
      </section>

      <section id="rolando" className="sec sec--rolando" aria-labelledby="rolando-t">
        <Bg id="bB" />
        <div className="wrap">
          <div className="sec-head">
            <h2 id="rolando-t" className="dsp sec-title sec-title--shadow">
              Tá rolando por aqui
            </h2>
            <a href="#publicacoes">Mostrar tudo</a>
          </div>
          <div className="cards">
            {highlights.map((post) => (
              <Link key={post.slug} className="sp" href={post.url}>
                <div className="sp__cover" style={{ background: post.cover ? undefined : post.bg }}>
                  {post.cover ? (
                    <img
                      src={post.cover}
                      alt=""
                      loading="lazy"
                      style={post.coverPosition ? { objectPosition: post.coverPosition } : undefined}
                    />
                  ) : (
                    <i
                      className={`fa-solid ${post.icon}`}
                      aria-hidden="true"
                      style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, color: post.fg }}
                    />
                  )}
                  <span className="sp__go" aria-hidden="true">
                    <i className="fa-solid fa-arrow-right" />
                  </span>
                </div>
                <p className="sp__title">{post.title}</p>
                <p className="sp__cat">
                  <i className={`fa-solid ${post.icon}`} aria-hidden="true" />
                  {post.group}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="musica" className="sec" aria-labelledby="musica-t">
        <Bg id="bC" />
        <div className="wrap wrap--1000">
          <div className="panel">
            <div className="record-row">
              <svg className="record" aria-hidden="true" focusable="false" viewBox="0 0 220 220" width="220" height="220">
                <rect width="220" height="220" fill="#A64032" />
                <rect width="220" height="220" fill="url(#ht)" opacity=".14" />
                <g className="record__disc">
                  <circle cx="110" cy="110" r="92" fill="#161411" />
                  <circle cx="110" cy="110" r="80" fill="none" stroke="#3A362F" strokeWidth="2" />
                  <circle cx="110" cy="110" r="66" fill="none" stroke="#3A362F" strokeWidth="2" />
                  <circle cx="110" cy="110" r="52" fill="none" stroke="#3A362F" strokeWidth="2" />
                  <circle cx="110" cy="110" r="34" fill="#F2BB38" />
                  <path d="M110 110L110 80" stroke="#161411" strokeWidth="6" />
                  <circle cx="110" cy="110" r="5" fill="#F4E9D7" />
                </g>
              </svg>
              <div style={{ flex: '1 1 320px', minWidth: 0 }}>
                <p className="kicker fr">
                  <i className="fa-solid fa-music" aria-hidden="true" />
                  Música paraense
                </p>
                <h2 id="musica-t" className="dsp sec-title" style={{ marginTop: 8 }}>
                  Aumenta esse som
                </h2>
                <p style={{ marginTop: 16, maxWidth: '52ch' }}>
                  Aqui entra tudo o que toca no Pará: aparelhagem, brega, tecnobrega, lambada e carimbó. Uma faixa de
                  cada vez, com um pouco da história de cada estilo.
                </p>
              </div>
            </div>
            <ol className="tracks">
              <Track
                n={1}
                label="Aparelhagem"
                text="As festas de aparelhagem surgiram em Belém nos anos 1940 e hoje são reconhecidas como patrimônio cultural imaterial."
              />
              <Track
                n={2}
                label="Tecnobrega"
                text="O tecnobrega nasceu da mistura do brega com elementos eletrônicos. É som de festa, feito aqui."
              />
              <Track
                n={3}
                label="Lambada"
                text="Em 2026, o Festival Lambateria celebra 10 anos de festa e os 50 anos da lambada."
                href={lambateriaUrl}
              />
              <Track
                n={4}
                label="Carimbó"
                text="O carimbó faz parte das manifestações que sustentam a cultura paraense."
              />
            </ol>
            <p className="tracks__note">Artistas, discos e playlists chegam em breve.</p>
          </div>
        </div>
      </section>

      <section id="cinema" className="sec" aria-labelledby="cinema-t">
        <Bg id="bA" />
        <div className="wrap wrap--960 center">
          <Badge icon="fa-film" />
          <h2 id="cinema-t" className="dsp sec-title sec-title--shadow">
            Bora pro cinema?
          </h2>
          <p className="cinema__lead">
            Filmes, documentários, festivais e salas que contam as nossas histórias. A gente começa pelas salas de rua
            de Belém.
          </p>
          <div className="marquee-names" aria-label="Salas de rua de Belém: Cine Olympia, Cine Palácio e Cine Ópera">
            <div className="cnd marquee-names__big" aria-hidden="true">
              Cine Olympia
            </div>
            <div className="marquee-names__row" aria-hidden="true">
              <Sparkle color="#F4E9D7" />
              <span className="cnd">Cine Palácio</span>
              <Sparkle color="#F4E9D7" />
              <span className="cnd">Cine Ópera</span>
              <Sparkle color="#F4E9D7" />
            </div>
            <p className="marquee-names__note fr">Salas que fazem parte da memória da cidade.</p>
          </div>
          <div className="ticket">
            <div className="ticket__main">
              <p className="fr">Entrada</p>
              <h3 className="dsp">Cine Olympia</h3>
              <p style={{ marginTop: 12 }}>
                Inaugurado em 1912, na Avenida Presidente Vargas, no bairro da Campina, em Belém.
              </p>
              <p style={{ marginTop: 8, fontWeight: 700 }}>Um dos cinemas mais antigos do Brasil.</p>
              <p style={{ marginTop: 8 }}>Passou por obras de restauro nos últimos anos.</p>
            </div>
            <div className="ticket__year" aria-hidden="true">
              <span className="dsp">1912</span>
            </div>
          </div>
          <p className="soon" style={{ marginTop: 28 }}>
            Em breve: os primeiros textos de cinema.
          </p>
        </div>
      </section>

      <section id="arte" className="sec" aria-labelledby="arte-t">
        <Bg id="bB" />
        <div className="wrap wrap--1000 center">
          <Badge icon="fa-palette" />
          <h2 id="arte-t" className="dsp sec-title sec-title--shadow">
            Arte que é nossa
          </h2>
          <div className="bigl" aria-hidden="true">
            {['B', 'E', 'L', 'É', 'M'].map((letter, index) => (
              <span key={index} className="dsp">
                {letter}
              </span>
            ))}
          </div>
          <p className="bigl-note fr">
            Letreiro de referência, feito com fonte digital. A ideia é, um dia, chamar um abridor de letras de verdade
            pra desenhar o do CULT.
          </p>
          <div className="panel--left">
            <p>
              As letras que enfeitam barcos, placas e fachadas pelo Pará são desenhadas por abridores de letras. É um
              ofício reconhecido como patrimônio imaterial do estado, e Belém ganhou o Instituto Letras que Flutuam,
              criado para promover e preservar essa tipografia dos barcos da Amazônia.
            </p>
            <a
              className="lnk"
              href="https://www.brasildefato.com.br/2024/10/15/belem-tem-primeiro-espaco-de-promocao-e-preservacao-da-tipografia-de-barcos-da-amazonia"
              target="_blank"
              rel="noopener noreferrer"
            >
              Leia a reportagem do Brasil de Fato<span className="sr"> (abre em nova aba)</span>
            </a>
            <p className="soon soon--tucupi" style={{ marginTop: 20 }}>
              Em breve: artistas, exposições e intervenções urbanas.
            </p>
          </div>
        </div>
      </section>

      <section id="culinaria" className="sec" aria-labelledby="culinaria-t">
        <Bg id="bC" />
        <div className="cook">
          <div className="cook__text">
            <Badge icon="fa-utensils" />
            <h2 id="culinaria-t" className="dsp sec-title sec-title--shadow">
              Tem gosto de Pará
            </h2>
            <p style={{ marginTop: 20 }}>
              Tem prato que faz a gente lembrar de casa. Aqui entram ingredientes, receitas e as histórias que vêm junto
              na panela.
            </p>
            <p className="soon" style={{ marginTop: 20 }}>
              Em breve: os primeiros textos de culinária.
            </p>
          </div>
          <div className="menu-board">
            <p className="menu-board__h fr">Hoje tem</p>
            <div className="menu-board__item">
              <h3 className="cnd">Maniçoba</h3>
              <p>Reconhecida como patrimônio imaterial do Pará.</p>
            </div>
            <div className="menu-board__item">
              <h3 className="cnd">Pato no tucupi</h3>
              <p>Também patrimônio imaterial do Pará, e presença no almoço do Círio.</p>
            </div>
            <p className="menu-board__end fr">O resto do cardápio chega com os próximos textos.</p>
          </div>
        </div>
      </section>

      <section id="cultura" className="sec" aria-labelledby="cultura-t">
        <Bg id="bA" />
        <div className="wrap center" style={{ maxWidth: 1100 }}>
          <Badge icon="fa-landmark" />
          <h2 id="cultura-t" className="dsp sec-title sec-title--shadow">
            Belém de perto
          </h2>
          <p style={{ margin: '20px auto 0', maxWidth: '54ch', fontSize: 20 }}>
            Histórias de bairros, ruas, mercados e festas. Nada de guia turístico: aqui é o olhar de quem conhece a
            cidade pelo dia a dia.
          </p>
          <div className="places">
            <div className="place">
              <svg className="place__disc" aria-hidden="true" focusable="false" viewBox="0 0 176 176" width="176" height="176">
                <rect width="176" height="176" fill="url(#az)" />
              </svg>
              <h3 className="cnd">Campina</h3>
              <p>É no bairro da Campina, na Avenida Presidente Vargas, que fica o Cine Olympia.</p>
            </div>
            <div className="place">
              <svg className="place__disc" aria-hidden="true" focusable="false" viewBox="0 0 176 176" width="176" height="176">
                <rect width="176" height="176" fill="url(#az)" />
              </svg>
              <h3 className="cnd">Nazaré</h3>
              <p>O bairro da Basílica de Nazaré, onde o Círio chega. Um assunto que o CULT já começou a contar.</p>
            </div>
            <div className="place">
              <svg className="place__disc place__disc--dashed" aria-hidden="true" focusable="false" viewBox="0 0 176 176" width="176" height="176">
                <rect width="176" height="176" fill="#161411" />
                <path d="M88 60V116M60 88H116" stroke="#F2BB38" strokeWidth="8" strokeLinecap="round" />
              </svg>
              <h3 className="cnd">E muito mais</h3>
              <p>Mercado, feira, rua ou festa. Os próximos lugares entram aqui.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="sec" aria-labelledby="sobre-t">
        <Bg id="bB" />
        <div className="wrap wrap--1000">
          <div className="about">
            <Badge icon="fa-user" variant="papel" />
            <h2 id="sobre-t" className="dsp sec-title" style={{ fontSize: 'clamp(30px, 4.4vw, 52px)' }}>
              Meu olhar sobre a nossa terra
            </h2>
            <div className="about__grid">
              <figure className="polaroid">
                <span className="polaroid__tape" aria-hidden="true" />
                <div className="polaroid__card">
                  <img
                    src={withBasePath('/images/thalyson-barco.jpg')}
                    alt="Thalyson de boné vinho e óculos escuros, sorrindo no convés de um barco, com o rio e um céu de nuvens ao fundo."
                    width={640}
                    height={640}
                    loading="lazy"
                  />
                  <figcaption className="fr">Thalyson Wilker</figcaption>
                </div>
              </figure>
              <div className="about__text">
                <p className="about__quote fr">
                  Não sou crítico de arte, jornalista cultural ou especialista em todas essas manifestações. Sou alguém
                  curioso, apaixonado pela própria terra e interessado em conhecer um pouco mais dela.
                </p>
                <p>
                  Nasci no Pará e cresci cercado por uma cultura que nunca deixou de me surpreender. Entre músicas,
                  sabores, histórias, festas e o jeito particular de viver da nossa gente, encontrei uma identidade que
                  carrego comigo.
                </p>
                <p>
                  O CULT nasceu da vontade de compartilhar um pouco disso. É meu espaço para falar das coisas que gosto,
                  descobrir artistas, conhecer histórias e olhar com mais atenção para a cultura da nossa terra.
                </p>
                <p>
                  Por aqui, a conversa é sobre o Pará, principalmente Belém, sua arte, sua música, seu cinema, sua
                  culinária e tudo aquilo que mantém nossa cultura viva.
                </p>
                <p className="about__sign fr">Thalyson</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="publicacoes" className="sec sec--pub" aria-labelledby="publicacoes-t">
        <Bg id="bC" />
        <div className="wrap wrap--1000">
          <div className="panel">
            <Badge icon="fa-newspaper" variant="papel" />
            <h2 id="publicacoes-t" className="dsp sec-title">
              Últimas publicações
            </h2>
            <PostFinder posts={posts} />
          </div>
        </div>
      </section>
    </div>
  );
}
