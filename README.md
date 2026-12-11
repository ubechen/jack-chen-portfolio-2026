# Jack Chen Portfolio 2026

Interactive Three.js portfolio gallery, built with React, TypeScript and Vite React SSG.

## Preview

https://ubechen.github.io/jack-chen-portfolio-2026/

This repository deploys only to the GitHub Pages test URL. No custom domain is attached. taiyun.design remains unchanged.

## Pages

- `/`: interactive gallery (current homepage)
- `/index-backup`: previous portfolio homepage
- `/index-v1`: earlier homepage backup
- `/exhibit-preview`: compatibility alias for the gallery
- `/about`, `/about-v1`, `/resume`, `/project/*`: existing content

## Develop

```sh
npm ci
npm run dev
```

## Build for GitHub Pages

```sh
GITHUB_PAGES=true npm run build
node scripts/prepare-pages.mjs
```

Push to `main` to build and deploy through GitHub Actions. GitHub Pages must use the GitHub Actions source.

## Included

Full website source and assets, public resume, exhibit models and reference materials in `Process`, and implementation notes in `docs`. `node_modules`, generated `dist`, local screenshots, caches and credentials are not committed.

Ask Jack uses a curated local knowledge base. Optional browser speech recognition may use the browser provider's online service. No ChatGPT API key is required. See `docs/ask-jack-qa-drafts.md` for questions awaiting confirmation.
