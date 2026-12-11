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

This repository contains the website source, public assets, and resume. Build output and local work files are excluded.

Ask Jack uses a curated question bank bundled with the site. Optional speech recognition may use the browser provider's online service.
