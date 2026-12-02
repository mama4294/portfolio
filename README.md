# Portfolio

Personal portfolio for Matthew Malone: process, controls and software projects.

## Stack

- [Vite](https://vite.dev) + React 19 + TypeScript (strict)
- React Router 7
- Tailwind CSS 4 (design tokens live in `src/index.css`)
- Archivo variable font, self-hosted via Fontsource
- Netlify for hosting and the contact form

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-checks, then outputs to dist/
npm run preview
```

Project content lives in `src/data/projects.ts`. Screenshots go in `public/projects/` as lowercase `.webp` files.

## Deploy

Netlify build command `npm run build`, publish directory `dist`. `public/_redirects` sends every route to `index.html` so client-side routes work on reload.
