<div align="center">

<img src="public/assets/logo-128.png" width="72" alt="" />

# Apresenta.ai: landing page

**Seus slides falam. Agora a plateia responde.**

[**apresenta-ai.github.io/landing**](https://apresenta-ai.github.io/landing/) ·
[English](https://apresenta-ai.github.io/landing/en/) ·
[Español](https://apresenta-ai.github.io/landing/es/)

![React 19](https://img.shields.io/badge/React-19-149eca?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646cff?logo=vite&logoColor=white)
![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/deploy-GitHub%20Pages-222?logo=github)
![Beta fechado](https://img.shields.io/badge/status-beta%20fechado-8b5cf6)

<br />

<img src="docs/screenshots/hero.webp" alt="Topo da página: título “Seus slides falam. Agora a plateia responde.” sobre um céu noturno, com um carrossel de slides reais embaixo" />

</div>

O site que apresenta o Apresenta.ai a professores, escolas e palestrantes: o que o produto
faz, para quem é, apresentações reais feitas com ele e um formulário para entrar no beta fechado.

## A página

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/recursos.webp" alt="Seção Recursos: enquete ao vivo no projetor com o resultado da turma" />
      <p><b>Recursos.</b> Quatro cenas animadas: enquete ao vivo, sinais da turma, perguntas anônimas e o leitor para quem não enxerga a tela.</p>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/para-quem.webp" alt="Seção Para quem: os cartões Modo aula e Modo palestra" />
      <p><b>Para quem.</b> Modo aula, para a turma que você conhece, e modo palestra, para uma plateia de centenas.</p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/screenshots/exemplos.webp" alt="Seção Exemplos: apresentações reais em planetas" />
      <p><b>Exemplos.</b> Apresentações que já foram para a frente de uma plateia, abertas direto no visualizador.</p>
    </td>
    <td valign="top">
      <img src="docs/screenshots/numeros.webp" alt="Seção Feito para a sala cheia: 3.000 pessoas e uma plateia de pontos" />
      <p><b>Sala cheia.</b> 3.000 pessoas na mesma apresentação; funciona até sem internet, pela rede Wi-Fi do lugar.</p>
    </td>
  </tr>
  <tr>
    <td valign="top">
      <img src="docs/screenshots/faq.webp" alt="Perguntas frequentes em acordeão" />
      <p><b>Perguntas frequentes.</b> Acordeão do beUI que não empurra a página ao abrir.</p>
    </td>
    <td valign="top">
      <img src="docs/screenshots/contato.webp" alt="Formulário Embarque na tripulação de testes" />
      <p><b>Quero testar.</b> O formulário do beta fechado, com tema espacial.</p>
    </td>
  </tr>
</table>

<img src="docs/screenshots/footer.webp" alt="Rodapé: uma sala de aula ilustrada assistindo a um slide do Apresenta.ai" />

<p align="center"><i>O rodapé: a turma vendo um slide de verdade do Apresenta.ai.</i></p>

### No celular, em três idiomas

<img src="docs/screenshots/mobile.webp" alt="O topo da página no celular em português, inglês e espanhol" />

## Rodar

```bash
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # build de produção em dist/ (com a pré-renderização)
pnpm typecheck
```

Para ver a build como no GitHub Pages, sirva `dist/` sob `/landing/` (por exemplo, um link
`landing → dist` numa pasta e `python3 -m http.server` nela). O `vite preview` não serve as
páginas `/en/` e `/es/`: ele devolve o `index.html` da raiz para qualquer caminho.

## Como funciona

| | |
|---|---|
| **Stack** | React 19, Vite, Tailwind v4, [motion](https://motion.dev), componentes do [shadcn/ui](https://ui.shadcn.com) e do [beUI](https://beui.dev) |
| **Idiomas** | `/landing/` (pt), `/landing/en/` e `/landing/es/`. Cada componente guarda as próprias frases (`useMsgs({ pt, en, es })`), e o conteúdo compartilhado fica em `src/content/landing.ts`. O idioma escolhido fica salvo e redireciona a raiz. |
| **SEO** | O build pré-renderiza a página nos três idiomas (`src/entry-server.tsx` + `scripts/prerender.mjs`): buscadores e prévias de link leem o texto sem JavaScript. `hreflang` no `<head>` e no `sitemap.xml`. |
| **Formulário** | Envia para `POST /__contato` no Worker do [deck-runtime](https://github.com/Apresenta-AI/deck-runtime) (`src/lib/contact.ts`). A equipe lê as respostas em `/__contatos.json` ou `.csv`, com a chave de resultados. |
| **Acessibilidade** | WCAG 2.2 AA: teclado, leitor de tela, foco visível, contraste. Respeita `prefers-reduced-motion` e tem um botão para pausar todas as animações. |
| **Deploy** | `.github/workflows/pages.yml` publica `dist/` no GitHub Pages a cada push na `main`. |

## Estrutura

```
src/
  App.tsx, main.tsx, i18n.tsx      # rotas, entrada, idiomas
  entry-server.tsx                 # render da página para a pré-renderização
  pages/home.tsx
  components/
    cosmos/     # as seções da página (hero, recursos, modos, sala cheia, formulário, nav)
    sections/   # rodapé
    motion/     # componentes do beUI (acordeão, carrossel, botão de envio…)
    magicui/    # barra de progresso da rolagem
    ui/         # primitivos do shadcn/ui e estrelas do Aceternity
  content/      # textos compartilhados (exemplos, perguntas, formulário)
  lib/          # seo, envio do formulário, utilitários
public/
  assets/       # logo, imagem de prévia (og.jpg), capturas dos decks, ilustração do rodapé
  sitemap.xml, robots.txt
scripts/
  prerender.mjs # grava dist/index.html, dist/en/ e dist/es/ já renderizados
```

## Editar

- **Textos de uma seção:** no próprio componente em `src/components/cosmos/`, no objeto `*_MSGS`
  com `pt`, `en` e `es`. O TypeScript avisa se um idioma ficar com formato diferente.
- **Exemplos, perguntas frequentes e opções do formulário:** `src/content/landing.ts`.
- **Título e descrição para buscadores:** `src/lib/seo.ts`.
- **Capturas deste README:** `docs/screenshots/`, tiradas do site publicado a 1440 px e 390 px.
