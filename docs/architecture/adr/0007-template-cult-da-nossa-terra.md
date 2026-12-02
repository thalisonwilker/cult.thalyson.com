---
name: adr-0007
description: Decisão de trocar a identidade visual e a estrutura de páginas do site pelo template "Da nossa terra, do nosso jeito".
alwaysApply: false
---

# ADR-0007: Template "Da nossa terra, do nosso jeito" no lugar do design editorial anterior

- **Status:** aceito
- **Data:** 2026-12-01
- **Decisores:** Thalyson, Claude
- **Substitui em parte:** [ADR-0004](0004-design-system-vanilla-css-editorial.md) (o design system editorial em tokens azul-noite e turquesa)

## Contexto
O site tinha uma identidade de revista crítica (tokens azul-noite, turquesa e dourado, cabeçalho editorial, Home de revista). O autor pediu um site mais descontraído, de quem fala do próprio Pará "do nosso jeito", com navegação que não deixe a pessoa se perder, páginas de texto refeitas para os textos já publicados e ícones Font Awesome 6. A referência visual é um cartaz de festival com interface de player. O objetivo declarado é trocar o `cult.thalyson.com` atual pelo novo template, sem perder as URLs já publicadas.

## Decisão
Vamos trocar a camada de apresentação do site público e manter o resto:
1. **Um só arquivo de estilo** (`src/styles/cult.css`, Vanilla CSS) com a paleta de Belém (verde mangueira, tucupi, urucum, papel, carvão) e tokens como variáveis CSS. Continua sem Tailwind, como no ADR-0004.
2. **Regras de navegação no domínio** (`src/domain/site-sections.ts`): mapa de seções, agrupamento de categorias em cinco grupos, seção atual pela rolagem e contexto da página. Os componentes só desenham.
3. **Rio com rabeta marajoara** no cabeçalho como recurso de orientação: a posição acompanha a rolagem e a etiqueta nomeia a seção. É decorativo para leitores de tela; quem informa o lugar é o menu (`aria-current`) e o caminho de pão.
4. **Fontes e ícones por CDN** (Google Fonts e Font Awesome 6.5.1 com SRI), o mesmo padrão que o projeto já usava para ícones.
5. **Rotas e conteúdo intactos:** `/{categoria}/{slug}/`, schema dos textos, `content-repository` e o editor local não mudam.
6. **Código antigo fica no repositório** (CSS e componentes do template anterior), fora de uso, porque os testes de identidade existentes ainda o referenciam e não há necessidade de apagá-lo agora.

Alternativas descartadas: usar Tailwind (contraria o ADR-0004 e traria dependência nova); manter o cabeçalho antigo e só trocar cores (não resolvia a orientação por seções); tocar áudio real no player (não há faixas licenciadas, então o player falso foi removido).

## Consequências
- **+** Navegação que diz onde a pessoa está em três lugares (menu, rio e caminho de pão).
- **+** Regras de navegação e busca testadas sem navegador.
- **+** Nenhuma URL publicada muda.
- **−** O site depende de duas folhas de fonte externas (Google Fonts e cdnjs); sem rede, cai para fontes do sistema.
- **−** Dívida: CSS e componentes antigos sem uso ainda no repositório.
