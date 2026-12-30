# Zed Clone

A standalone front-end recreation of the [zed.dev](https://zed.dev) website, built with React, Vite, Tailwind CSS and TypeScript.

All pages, assets and fonts are self-hosted inside the project — there is no runtime dependency on `zed.dev` or `delta.dev`.

## Tech stack

- [React 19](https://react.dev)
- [Vite 6](https://vite.dev)
- [Tailwind CSS 4](https://tailwindcss.com) (via `@tailwindcss/vite`)
- [TypeScript 5.8](https://www.typescriptlang.org)
- [lucide-react](https://lucide.dev) icons

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build into dist/
npm run preview  # serve the production build on http://localhost:4173
```

## Project structure

```
src/
├── components/   # Header, Hero, sections, modals, page shell
├── pages/        # Home, feature pages, Delta pages, company & legal pages
├── config/       # siteConfig.ts — brand name, title, links (single place to rebrand)
├── data/         # blog posts, extensions, contributors, extracted assets
├── hooks/        # shared hooks
├── router.tsx    # client-side routing
└── index.css     # Tailwind entry + design tokens
public/
├── fonts/        # IBM Plex Sans/Serif, iA Writer Quattro, Lilex (woff2)
├── img/          # avatars, blog images
└── media/        # logos, favicons, noise texture
```

## Rebranding

Everything brand-related lives in `src/config/siteConfig.ts`. Edit that single file to change the name, title, description and social/repository links.

## License

This is an unofficial, educational recreation. Zed, the Zed logo and all related marks are the property of [Zed Industries](https://zed.dev). The original site design and content are copyrighted by their respective owners — please don't use this project commercially without permission.
