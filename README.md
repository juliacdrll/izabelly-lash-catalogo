# Catálogo digital — Izabelly Lash

Catálogo de procedimentos interativo, no formato de revista digital: uma página por vez, com sumário, botões de avançar e voltar, deslizar para os lados no celular, fotos ampliáveis, agendamento pelo WhatsApp e mapa.

Feito com **React + TypeScript + Tailwind CSS (Vite)**. O resultado é um site estático: pode ser publicado de graça em Vercel, Netlify ou GitHub Pages.

## WhatsApp

O número fica em `src/data/catalogo.ts` (DDI + DDD + número, só dígitos):

```ts
whatsapp: '5515997202870',
```


## Rodar no computador

Requisito: Node.js 20 ou mais recente.

```bash
npm install
npm run dev        # abre em http://localhost:5173
npm run build      # gera a pasta dist/ pronta para publicar
npm run preview    # confere a versão final em http://localhost:4173
```

## Publicar e ter um link único

**Opção 1 — Netlify Drop (mais simples, sem conta de GitHub)**
1. Rode `npm run build`.
2. Acesse https://app.netlify.com/drop e arraste a pasta `dist/`.
3. O Netlify gera um link (ex.: `izabelly-lash.netlify.app`). Em *Site settings → Change site name* dá para escolher o nome.

**Opção 2 — Vercel (atualiza sozinho a cada alteração)**
1. Suba este projeto para um repositório no GitHub.
2. Em https://vercel.com, clique em *Add New → Project* e importe o repositório.
3. A Vercel detecta o Vite sozinha (build `npm run build`, saída `dist`). Clique em *Deploy*.

**Opção 3 — GitHub Pages**
Rode `npm run build` e publique o conteúdo de `dist/` na branch `gh-pages` (o projeto já usa caminhos relativos, então funciona em qualquer pasta).

Domínio próprio (ex.: `izabellylash.com.br`): Netlify e Vercel permitem conectar em *Domains*.

## Onde editar cada coisa

| O quê | Onde |
|---|---|
| Valores, nomes e descrições dos procedimentos | `src/data/catalogo.ts` |
| WhatsApp e endereço | `src/data/catalogo.ts` → `CONTATO` |
| Regras de atendimento | `src/data/catalogo.ts` → `REGRAS` |
| Fotos | `src/assets/fotos/` (mesmo nome de arquivo substitui a foto) |
| Textos e layout das páginas | `src/pages/paginas.tsx` |
| Cores e fontes | `src/index.css` (`@theme`) |

### Certificados

1. Coloque as fotos dos certificados em `src/assets/certificados/` (de preferência `.webp` ou `.jpg`).
2. Em `src/data/catalogo.ts`, importe cada imagem e adicione em `CERTIFICADOS`:

```ts
import cert1 from '../assets/certificados/volume-russo.webp'

export const CERTIFICADOS: Certificado[] = [
  { src: cert1, curso: 'Volume Russo', instituicao: 'Nome da escola', ano: '2024' },
]
```

A página **Certificações** aparece sozinha entre *Manutenção* e *Regras de atendimento* assim que houver ao menos um certificado, e a numeração das páginas se ajusta.

## Estrutura

```
src/
  data/catalogo.ts      dados do catálogo (tudo que muda com frequência)
  pages/paginas.tsx     as páginas da revista, na ordem
  components/           assinatura, fotos ampliáveis, visor de fotos, ícones
  lib/links.ts          links do WhatsApp e do Google Maps
  App.tsx               navegação: sumário, avançar/voltar, deslizar, teclado
```

Cada página tem endereço próprio (`#sobre`, `#sobrancelhas`, `#cilios`, `#manutencao`, `#localizacao`…), então dá para mandar para a cliente o link direto de uma seção.

Fotos tratadas a partir dos originais: recorte das barras e balões do WhatsApp e das bordas pretas, sem alterar cor nem proporção.
