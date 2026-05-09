# Deployment

Date: 2026-05-09

## GitHub

- Repository: `https://github.com/macabyavaha7-sys/minimalist-white-website.git`
- Default branch: `main`
- Visibility: public
- Deployment target: GitHub Pages
- Workflow: `.github/workflows/deploy-pages.yml`

## Build

- Framework: Vite
- Node runtime in CI: Node 20
- Install: `npm ci`
- Build: `npm run build`
- Pages base path: `/minimalist-white-website/`
- Build environment variable: `VITE_BASE_PATH=/minimalist-white-website/`
- Output directory: `dist`
- SPA fallback: `scripts/create-pages-404.mjs` copies `dist/index.html` to `dist/404.html`.

## Routing Notes

The app uses client-side routes such as `/gallery`, `/culture`, `/specs`, `/work/:slug`, and `/trajectory/:slug`.

Because GitHub Pages serves this repository under `/minimalist-white-website/`, `src/main.js` uses `import.meta.env.BASE_URL` to:

- prefix local navigation links with the Pages base path
- strip the base path before route matching
- prefix public assets such as `/assets/data/works.json`

## Verification

Production-path verification command used locally:

```bash
VITE_BASE_PATH=/minimalist-white-website/ npm run build
npx vite preview --host 127.0.0.1 --port 5221 --strictPort
PREVIEW_URL=http://127.0.0.1:5221/minimalist-white-website/ npm run test:smoke
```
