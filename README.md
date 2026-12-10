# personal-vue-tailwind

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Type Support for `.vue` Imports in TS

TypeScript cannot handle type information for `.vue` imports by default, so we replace the `tsc` CLI with `vue-tsc` for type checking. In editors, we need [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) to make the TypeScript language service aware of `.vue` types.

## Customize configuration

See [Vite Configuration Reference](https://vite.dev/config/).

## Project Setup

```sh
yarn
```

### Compile and Hot-Reload for Development

```sh
yarn dev
```

### Type-Check, Compile and Minify for Production

```sh
yarn build
```

### Lint with [ESLint](https://eslint.org/)

```sh
yarn lint
```

## Deploy ke Cloudflare

Repo ini adalah SPA statis (Vue + vue-router `createWebHistory`), jadi butuh SPA fallback.
Dua target sudah disiapkan; pilih salah satu.

### Opsi 1 — Cloudflare Workers (static assets)

Config aktif: `wrangler.jsonc` (`assets.directory = ./dist`, `not_found_handling = single-page-application`).

```sh
yarn deploy          # = yarn build && wrangler deploy
yarn preview:cf      # cek lokal via wrangler dev (SPA fallback ikut diuji)
```

Build di CI/Cloudflare: **build command** `yarn build`, **deploy command** `npx wrangler deploy`.

### Opsi 2 — Cloudflare Pages

1. Rename `wrangler.pages.toml` → `wrangler.toml`, dan hapus/rename `wrangler.jsonc`
   (Wrangler selalu memenangkan `wrangler.jsonc` bila keduanya ada, dan Pages tidak membacanya).
2. Hubungkan repo di dashboard Pages: build command `yarn build`, output directory `dist`.
3. Atau manual: `yarn deploy:pages`.

SPA fallback di Pages memakai `public/_redirects` (`/* /index.html 200`) yang otomatis
ikut tersalin ke `dist/`. Catatan: Workers tidak mendukung rewrite status 200, jadi di
Workers baris itu diabaikan dan fallback diatur `not_found_handling`.

### Catatan build di Cloudflare

- Node dipatok lewat `.node-version` (22). Cloudflare juga bisa memakai env `NODE_VERSION`.
- `.yarn/cache` **tidak** di-commit (hanya `.yarn/releases` + `.yarnrc.yml`), karena builder
  Cloudflare jalan di linux-x64 sementara cache lama berisi binary darwin-arm64.
- `public/_headers` mengatur cache immutable untuk `/assets/*` dan header keamanan dasar.
  Kalau nanti menambah CSP, sesuaikan dengan resource yang benar-benar dimuat.
- File `.env*` tidak ikut ter-commit; set variabel di dashboard Cloudflare
  (Settings → Variables and Secrets). Untuk secret lokal pakai `.dev.vars` (sudah di-ignore).
# portfolio-vue-tailwind
