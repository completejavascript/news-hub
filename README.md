# news-hub

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## Project Setup

```sh
pnpm install
```

### Compile and Hot-Reload for Development

```sh
pnpm dev
```

### Type-Check, Compile and Minify for Production

```sh
pnpm build
```

### Lint with [ESLint](https://eslint.org/)

```sh
pnpm lint
```

## NewsAPI key

The key never goes into the browser bundle.

- Local dev: put `NEWS_API_KEY=...` in `.env` (git-ignored). The Vite dev server proxies `/api/*` to NewsAPI and adds the key.
- Production (Cloudflare Pages): add `NEWS_API_KEY` as a secret in Settings > Variables and Secrets. The Pages Function `functions/api/[url].js` adds the key, only allows `top-headlines`, `top-headlines/sources` and `everything`, and caches answers for 5 minutes.
