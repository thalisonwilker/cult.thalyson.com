---
name: spec
description: Contrato da feature 0018 (novo template do CULT, com navegação por seções, barquinho no rio e páginas de texto refeitas).
alwaysApply: true
---

# Spec — 0018: Novo template do CULT ("Da nossa terra, do nosso jeito")

> **Fonte da verdade.** Status: implementado
> O site público passa a usar o novo template: cartaz de festival com interface de player, paleta de Belém (verde mangueira, tucupi, urucum, papel, carvão), ícones Font Awesome 6, navegação que diz onde a pessoa está e páginas de texto refeitas. O conteúdo atual (3 textos) e as URLs `/{categoria}/{slug}/` não mudam.

## Resumo
O site passa a ter uma Home em seções (início, música, cinema, arte, culinária, cultura, sobre, textos), um cabeçalho que marca a seção atual e um rio com uma rabeta marajoara que anda conforme a página rola, além de uma página de texto com caminho de pão, índice, compartilhar e navegação entre textos.

## Critérios de aceite

### AC-1: O menu marca a seção atual na Home
- **Dado** a Home aberta no navegador
- **Quando** a pessoa rola a página ou clica em um item do menu
- **Então** o item da seção que está na linha de leitura aparece destacado e recebe `aria-current="location"`, e as seções "Eu sou apaixonado..." e "Tá rolando por aqui" contam como "Início"
- **E** no celular o menu abre em lista com o texto "Você está aqui" no item atual e fecha com a tecla Esc ou ao escolher um item

### AC-2: Categorias agrupadas em cinco grupos com ícone
- **Dado** qualquer categoria cadastrada em `src/data/categories.json`
- **Quando** um texto dela for exibido em cartão, lista, caminho de pão ou rótulo
- **Então** ele aparece sob um dos grupos Música, Cinema, Arte, Cultura ou Culinária, com cor, ícone Font Awesome 6 e a seção do menu correspondentes
- **E** uma categoria desconhecida cai em Cultura em vez de quebrar a página

### AC-3: O barquinho acompanha a rolagem e nomeia o lugar
- **Dado** qualquer página do site
- **Quando** a pessoa rola a página
- **Então** a rabeta no rio do cabeçalho avança de 0% a 100% da largura conforme a rolagem, deixa um rastro amarelo atrás e mostra acima de si o nome da seção atual (na Home), o grupo do texto (em uma página de texto) ou "Fora da rota" (em página inexistente)
- **E** o rio fica escondido de leitores de tela e as animações param quando o sistema pede menos movimento (`prefers-reduced-motion`)

### AC-4: Página de texto com caminho de pão e índice
- **Dado** um texto publicado
- **Quando** a página dele for aberta
- **Então** ela mostra o caminho "Início > grupo > título" (o último item com `aria-current="page"`), capa, data, tempo de leitura, autor e tags
- **E** se o texto tiver 2 ou mais títulos `<h2>`, mostra o índice "Neste texto" com um link para cada título (cada `<h2>` recebe um `id` estável sem acentos) e marca o trecho que está sendo lido; no celular o índice começa recolhido

### AC-5: Compartilhar e continuar lendo
- **Dado** um texto publicado
- **Quando** a pessoa chegar ao fim dele
- **Então** ela encontra os botões "Copiar link" (avisa "Link copiado.") e "WhatsApp" (abre em nova aba), os cartões "Texto anterior" e "Próximo texto" (o mais antigo e o mais novo que ele, quando existirem) e os botões "Ver todos os textos" e "Voltar ao início"

### AC-6: Últimas publicações com busca, filtro e páginas
- **Dado** a seção "Últimas publicações" da Home
- **Quando** a pessoa filtra por grupo, digita na busca ou troca de página
- **Então** a lista mostra só os textos que combinam (a busca ignora acento e maiúscula e também olha o nome do grupo), com 6 textos por página, e uma frase de resultado (ex.: `2 textos em Cultura`) lida por leitores de tela
- **E** quando nada combina aparece "Égua, não achei nada por aqui." com o botão "Limpar busca e filtros"

### AC-7: Vitrine "Tá rolando por aqui" nunca fica vazia
- **Dado** o acervo publicado
- **Quando** a Home for gerada
- **Então** a vitrine mostra até 3 textos: primeiro os marcados com `featured: true` (regra de `selectFeatured`) e, se faltar, completa com os mais recentes que não são rascunho; rascunhos nunca entram

### AC-8: As URLs dos textos continuam as mesmas
- **Dado** os textos publicados hoje em `cult.thalyson.com`
- **Quando** `npm run build` terminar
- **Então** `out/{categoria}/{slug}/index.html` existe para cada um deles, com o mesmo endereço de antes, `<link rel="canonical">` apontando para ele e dados `Article` (JSON-LD)

### AC-9: Ícones Font Awesome 6
- **Dado** qualquer componente do template
- **Quando** ele usar um ícone
- **Então** usa classes `fa-solid` ou `fa-brands` do Font Awesome 6 já carregado em `app/layout.tsx` e, sendo decorativo, leva `aria-hidden="true"`; a informação nunca depende só do ícone

### AC-10: Acessibilidade de base
- **Dado** qualquer página
- **Quando** a pessoa navegar só pelo teclado
- **Então** o primeiro foco leva ao link "Pular para o conteúdo"; todo elemento interativo mostra foco visível; botões, chips e links de menu têm altura mínima de 44px; o texto corrente tem contraste mínimo de 4,5:1 sobre o fundo (papel/tucupi sobre verde mangueira ou carvão)

### AC-11: Isolamento de produção
- **Dado** a execução de `npm run build`
- **Quando** o build terminar
- **Então** `out/` não contém `admin` nem rota do editor local

## Casos de borda e erros
- Menos de 3 textos publicados: a vitrine mostra os que existem; sem nenhum texto, a vitrine e a lista ficam vazias e a lista mostra o aviso de nada encontrado.
- Texto sem capa: o cartão usa a cor e o ícone do grupo no lugar da imagem.
- Texto sem `<h2>` (ou com 1 só): a página não mostra índice e o corpo ocupa a largura toda.
- Texto antigo ou novo ausente: o cartão correspondente some; se os dois faltam, só aparecem os botões.
- Rolagem sem altura útil (página curta): o barquinho fica no início (0%).
- `navigator.clipboard` indisponível: o botão avisa para copiar o endereço pela barra do navegador.
- Caminho como `/musica/` ou `/nada/aqui/`: não é página de texto; o menu não marca nenhum item e o barquinho diz "Fora da rota".

## Fora de escopo
- Tocar áudio de verdade (o player falso da prévia foi removido; a seção de música é só uma lista de estilos).
- Redes sociais, política de privacidade e playlist do Spotify (aparecem como "em breve").
- Apagar o CSS e os componentes do template anterior (`tokens.css`, `global.css`, `components.css`, `Header`, `Footer`, etc.): saem de uso, mas ficam no repositório.
- Mudar o editor/admin local ou o conteúdo dos textos existentes.
- Sitemap e robots.

## Rastreabilidade
- Visão do produto: [`docs/product/vision.md`](../../docs/product/vision.md)
- ADR relacionado: [`ADR-0007`](../../docs/architecture/adr/0007-template-cult-da-nossa-terra.md)
- Specs relacionadas: [`0008`](../0008-identidade-visual-abridores-letras/spec.md), [`0010`](../0010-urls-por-categoria-e-correcao-portas/spec.md), [`0015`](../0015-migracao-nextjs/spec.md)
