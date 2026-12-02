---
name: tasks
description: Decomposição e gates executáveis da feature 0018 (novo template do CULT).
alwaysApply: false
---

# Tasks — 0018: Novo template do CULT

> Decomposição da implementação. Cada task mapeia para um ou mais `AC-N` e tem um gate executável.

## Plano
| # | Task | Cobre AC | Depende de | Gate (comando) | Status |
|---|---|---|---|---|---|
| 1 | Módulos de domínio puros com testes: `site`, `site-sections`, `toc`, `adjacent`, `post-filter`, `highlights` | AC-1, AC-2, AC-3, AC-4, AC-5, AC-6, AC-7 | — | `npm run test:unit` | done |
| 2 | Estilos do template em `src/styles/cult.css` (paleta, tipografia, rio, cartaz, player, página de texto) | AC-1, AC-3, AC-10 | — | `npm run build` | done |
| 3 | Componentes: `SiteHeader`, `Rabeta`, `SiteFooter`, `SvgDefs`, `Sparkle`, `BackToTop`, `PostTOC`, `ShareButtons`, `PostFinder` | AC-1, AC-3, AC-4, AC-5, AC-6, AC-9, AC-10 | 1, 2 | `npm run typecheck` | done |
| 4 | Páginas: `app/layout.tsx`, `app/page.tsx`, `app/HomeContent.tsx`, `app/[category]/[slug]/page.tsx`, `app/not-found.tsx`; logo em `public/images/cult-logo.png` e foto em `public/images/thalyson-barco.jpg` | AC-4, AC-5, AC-6, AC-7, AC-8, AC-9, AC-10 | 3 | `npm run build` | done |
| 5 | Conferir a saída estática: URLs dos textos, canonical, JSON-LD e ausência de admin | AC-8, AC-11 | 4 | `npm run build && test -f out/musica/festival-lambateria-2026-celebra-10-anos-de-festa-e-os-50-anos-da-lambada/index.html && test -f out/patrimonio/as-14-procissoes-do-cirio-de-nazare/index.html && test -f out/patrimonio/fitinhas-do-cirio-de-nossa-senhora-de-nazare/index.html && grep -q 'rel="canonical"' out/patrimonio/as-14-procissoes-do-cirio-de-nazare/index.html && grep -q 'application/ld+json' out/patrimonio/as-14-procissoes-do-cirio-de-nazare/index.html && test ! -e out/admin` | done |
| 6 | Esteira: ADR, glossário, STATE e links relativos | AC-1 a AC-11 | 5 | `node scripts/audit-esteira.mjs .` | done |

## Plano de Teste
- Unidade: `src/domain/site-sections.test.ts`, `toc.test.ts`, `adjacent.test.ts`, `post-filter.test.ts` e `highlights.test.ts`, com cada caso nomeado pelo `AC-N` que cobre.
- Aceite (build): gate da task 5 verifica que cada URL existente continua gerada, que há canonical e JSON-LD e que `out/` não tem `admin`.
- Verificação visual: página renderizada nas larguras 1440, 768 e 375 px (Home e texto) e navegação por teclado (primeiro foco no link "Pular para o conteúdo").
- Auditoria: `node scripts/audit-esteira.mjs .` e `node scripts/eval-spec-fidelity.mjs .`.

## Divergências (SPEC_DEVIATION)
- Nenhuma divergência registrada.
