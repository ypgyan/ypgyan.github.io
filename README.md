# ypgyan.github.io

Meu site pessoal: minha história, meus projetos e meu blog. Feito com [Astro](https://astro.build) e publicado no GitHub Pages.

## Escrever um texto

Crie um arquivo `.md` em `src/content/blog/`. O nome do arquivo vira o endereço: `meu-texto.md` abre em `/blog/meu-texto/`. Use letras minúsculas, sem acento e com hífen no lugar de espaço.

```md
---
titulo: Título do texto
resumo: Uma frase sobre o texto.
data: 2027-01-15
assunto: Código
---

## Primeira parte

Seu texto aqui.
```

O assunto pode ser `Código`, `Infraestrutura`, `IA` ou `Carreira`. Para criar outro, mude a lista em `src/content.config.ts` e em `src/pages/blog/index.astro`. Cada `##` entra no índice do texto.

Este repositório é público. Guarde rascunhos fora dele.

## Adicionar um projeto

Crie um arquivo `.md` em `src/content/projetos/`. Copie `este-site.md` para um projeto simples ou `sessions.md` para um projeto com página própria.

## Mudar a história e a abertura

Os textos estão em `src/dados.ts`.

## Ver no computador

Precisa do Node 22.23.4 ou mais novo.

```sh
npm install
npm run dev
```

O site abre em `http://localhost:4321`.

## Publicar

Cada mudança enviada para `main` atualiza o site. Na primeira vez, abra Settings, Pages, e escolha GitHub Actions em Source.
