# Portfólio — Pedro Henrique

Portfólio pessoal em **HTML, CSS e JavaScript puros** (sem framework),
visual grafite/branco/cinza, tipografia Inter com detalhes em Fraunces
(Google Fonts, licença OFL) e imagens embutidas no HTML. O [Vite](https://vite.dev)
é usado só para empacotar o JS/CSS — `node_modules/`, `dist/` e `verify/`
ficam no `.gitignore`.

## Estrutura

```
index.html    → conteúdo (seções: início, projetos, sobre, stack, experiência, contato)
styles.css    → todo o visual (tema grafite, responsivo)
script.js     → menu mobile, animações de scroll-reveal e filtros de projetos
public/       → arquivos servidos como estão (favicon)
package.json  → dependências: apenas vite (dev)
```

## Rodar localmente

```bash
npm install
npm run dev
```

Depois abra a URL que o Vite mostrar (geralmente http://localhost:5173).

## Build

```bash
npm run build
```

Gera a pasta `dist/` com o site pronto para publicar.
Para conferir o build localmente: `npm run preview`.

## Publicar (Vercel)

O site fica na **raiz do repositório** e o deploy é na
[Vercel](https://vercel.com). O arquivo `vercel.json` já deixa tudo
configurado (framework Vite, build `npm run build`, saída `dist`).
Cada push na branch `main` republica automaticamente.

> Não há rotas de SPA (a navegação é por âncoras `#sobre`, `#projetos` etc.),
> então não precisa configurar rewrites/redirects.
