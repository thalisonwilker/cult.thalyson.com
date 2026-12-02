---
name: glossary
description: Linguagem ubíqua. Puxe ao nomear, modelar domínio ou escrever specs.
alwaysApply: false
---

# Glossário — Linguagem Ubíqua

> A fonte única do vocabulário do sistema `cult.thalyson.com`. O mesmo termo aparece aqui, na spec e no código.

| Termo                     | Definição                                                                         | NÃO confundir com                                | Contexto (bounded context) |
|---------------------------|-----------------------------------------------------------------------------------|--------------------------------------------------|----------------------------|
| **Acervo**                | Conjunto consolidado e público de todos os ensaios, resenhas e obras catalogadas. | Repositório de arquivos brutos                   | Editorial & Ensaios        |
| **Categoria**             | Grande eixo temático da cultura (ex.: Cinema, Literatura, Música, Ensaios).       | Tag ou subtópico                                 | Taxonomia & Obras          |
| **Content Collection**    | Coleção tipada de arquivos Markdown/MDX gerenciada pelo Astro no schema local.   | Banco de dados relacional                        | Infraestrutura / Conteúdo  |
| **Autor**                 | Escritor que compartilha vivências, histórias, reflexões e manifestações do Pará. | Administrador técnico de infraestrutura          | Editorial & Ensaios        |
| **Ensaio**                | Texto autoral aprofundado, reflexivo e crítico sobre uma ou mais manifestações.   | Notícia rápida ou sinopse superficial            | Editorial & Ensaios        |
| **Ficha de Obra**         | Conjunto estruturado de metadados de um livro, filme ou álbum (ano, autor, etc.). | Texto do ensaio em si                            | Taxonomia & Obras          |
| **Referência Cruzada**    | Link conceitual que conecta duas obras ou um ensaio a uma obra citada.            | Link externo genérico para outra página web      | Taxonomia & Obras          |
| **Resenha**               | Análise crítica focada especificamente em uma obra cultural única.                | Ensaio temático amplo / compilado                | Editorial & Ensaios        |
| **Tempo de Leitura**      | Estimativa de minutos necessários para leitura integral em ritmo médio (WPM).     | Tempo de permanência do usuário na página        | Editorial & Ensaios        |
| **Destaque**              | Publicação não-rascunho com `featured: true`, exibida no bloco Em Destaque da Home (máx. 3). | Ensaio qualquer do acervo ou rascunho com flag | Editorial & Ensaios        |
| **Seção**                 | Bloco da Home com endereço próprio (`#musica`, `#cinema`...), representado por um item do menu. | Página ou categoria de texto                     | Navegação & Template       |
| **Grupo**                 | Uma das cinco divisões que o leitor vê (Música, Cinema, Arte, Cultura, Culinária); cada categoria cai em um grupo. | Categoria do frontmatter (`patrimonio`, `artes`...) | Navegação & Template       |
| **Rabeta**                | Barquinho animado no rio do cabeçalho; anda conforme a rolagem e mostra o nome da seção atual. | Barra de progresso de leitura                    | Navegação & Template       |
