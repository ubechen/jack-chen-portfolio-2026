# Jack Chen Portfolio 2026

Jack’s Product Campus, an interactive Three.js portfolio, built with React, TypeScript and Vite React SSG.

## Preview

https://ubechen.github.io/jack-chen-portfolio-2026/

This repository deploys only to the GitHub Pages test URL. No custom domain is attached. taiyun.design remains unchanged.

## Pages

- `/`: Jack’s Product Campus (current homepage)
- `/archive/gallery-2026-v1.html`: previous interactive gallery, also available at `/archive/gallery-2026-v1/`
- `/campus-preview`: campus preview alias
- `/index-backup`: previous portfolio homepage
- `/index-v1`: earlier homepage backup
- `/exhibit-preview`: compatibility alias for the previous interactive gallery
- `/about`, `/about-v1`, `/resume`, `/project/*`: existing content

## Develop

```sh
npm ci
npm run dev
```

## Build for GitHub Pages

```sh
GITHUB_PAGES=true npm run build
npm run check:search
```

The postbuild step derives the sitemap from the static HTML and keeps the real 404 page. The Pages build uses self-referencing URLs under the repository path. A root-domain build uses taiyun.design. Use only the build matching the public deployment. A robots.txt inside a Pages project does not control the host root.

After copying the independent game into `dist/play-lab/`, the Pages workflow runs `node scripts/prepare-pages.mjs --game` and `npm run check:search -- --game`. The checks cover metadata, structured data, internal links, PDFs and index exclusions. Only the exported game HTML is annotated.

Push to `main` to build and deploy through GitHub Actions. GitHub Pages must use the GitHub Actions source.

## Included

This repository contains the website source, public assets, and resume. Build output and local work files are excluded.

Ask Jack uses a curated question bank bundled with the site. Optional speech recognition may use the browser provider's online service.
