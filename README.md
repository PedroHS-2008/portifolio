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

## Publicar

O deploy usa build: comando `npm run build`, saída `dist`.
O único ajuste é a **pasta raiz** (root directory), que depende de onde
estes arquivos ficam no repositório:

- **Na raiz do repo:** root directory = `/` (ou vazio).
- **Na subpasta `portfolio/`:** root directory = `portfolio`.

### Cloudflare Pages

1. No painel da Cloudflare: **Workers & Pages → Create → Pages → Connect to Git**
   e selecione o repositório.
2. Configuração de build:
   - **Framework preset:** Vite (ou None, preenchendo os campos abaixo)
   - **Root directory:** conforme o caso acima (`/` ou `portfolio`)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
3. **Save and Deploy.** Cada push na branch principal republica automaticamente.

### Vercel

1. Em vercel.com: **Add New → Project** e importe o repositório.
2. Configuração:
   - **Framework Preset:** Vite
   - **Root Directory:** conforme o caso acima (`.` ou `portfolio`)
   - **Build Command:** `npm run build` (padrão do preset)
   - **Output Directory:** `dist` (padrão do preset)
3. **Deploy.** Cada push republica automaticamente.

> Não há rotas de SPA (a navegação é por âncoras `#sobre`, `#projetos` etc.),
> então não precisa configurar rewrites/redirects em nenhum dos dois.
