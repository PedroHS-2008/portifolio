# Portfólio — Pedro Henrique

Portfólio pessoal em **HTML, CSS e JavaScript puros** (sem framework),
tema claro de outono (branco quente + âmbar/laranja), com efeito de folhas
caindo do pacote npm [`falling-leaves`](https://www.npmjs.com/package/falling-leaves)
(MIT). O [Vite](https://vite.dev) é usado só para empacotar o JS/CSS e a
dependência — `node_modules/` e `dist/` ficam no `.gitignore`.

## Estrutura

```
index.html    → conteúdo (seções: início, sobre, projetos, stack, experiência, contato)
styles.css    → todo o visual (tema claro outono, glassmorphism, responsivo)
script.js     → menu mobile, animações de scroll-reveal e as folhas caindo
public/       → arquivos servidos como estão (favicon.svg)
package.json  → dependências: falling-leaves (runtime) e vite (dev)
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
configurado (framework Vite, build `npm run build`, saída `dist`), então
é só importar:

1. Em vercel.com: **Add New → Project** e importe o repositório
   `PedroHS-2008/portifolio`.
2. Não precisa mudar nada: **Framework Preset** Vite, **Root Directory**
   `./`, **Build Command** `npm run build`, **Output Directory** `dist`
   (lidos do `vercel.json`).
3. **Deploy.** Cada push na branch `main` republica automaticamente.

> Não há rotas de SPA (a navegação é por âncoras `#sobre`, `#projetos` etc.),
> então não precisa configurar rewrites/redirects.

### Alternativa: Cloudflare Pages

Workers & Pages → Create → Pages → Connect to Git, selecione o repositório,
framework preset **Vite**, root directory `/`, build command
`npm run build`, build output directory `dist`, Save and Deploy.
