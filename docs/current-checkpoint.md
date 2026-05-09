# Current Checkpoint

Date: 2026-05-09

## Project

- Name: apple灌木
- Path: `C:/Users/Administrator/Documents/New project/website-reproduction-system/projects/001-apple-guanmu`
- Preview URL: `http://127.0.0.1:5220/`
- GitHub repository: `https://github.com/macabyavaha7-sys/minimalist-white-website.git`
- Cloud deployment target: GitHub Pages via GitHub Actions
- Pages base path: `/minimalist-white-website/`
- Important note: `http://127.0.0.1:5212/` belongs to the older independent task `灌木首页遮罩动效`, not this project.

## Current Status

The project is a Vite local functional replica inspired by Apple product-page presentation, using 灌木 content and local works data.

Implemented:

- Homepage route `/`
- Gallery route `/gallery`
- Culture route `/culture`
- Specs route `/specs`
- Work detail route `/work/:slug`
- Local works data with 20 works
- Homepage scrolling lineup with 12 works
- Gallery search, category filters, pagination, card detail routes
- Gallery hover stats card
- Homepage night shrub binary mask hero
- GitHub Pages base-path routing and asset support
- GitHub Actions deployment workflow
- SPA fallback generation through `dist/404.html`

## Cloud Deployment

Deployment is configured for GitHub Pages.

- Workflow: `.github/workflows/deploy-pages.yml`
- Build env: `VITE_BASE_PATH=/minimalist-white-website/`
- Output: `dist/`
- Fallback: `scripts/create-pages-404.mjs`
- Local Pages-path preview: `http://127.0.0.1:5221/minimalist-white-website/`
- Verification command: `PREVIEW_URL=http://127.0.0.1:5221/minimalist-white-website/ npm run test:smoke`

## Latest Hero Work

The homepage hero work-card stack has been replaced with a floating shrub rock scene.

Current behavior:

- Idle state shows a centered floating shrub rock.
- Pointer hover or movement reveals the binary-code layer through a soft circular mask.
- The natural layer is masked out in the reveal area so the binary layer is clearer.
- `0` / `1` particles rise from the pointer position.
- Rectangular helper highlight layer has been removed.
- Source images are processed into project-local transparent cutout versions.

Current files:

- `src/main.js`
- `src/styles.css`
- `scripts/process-hero-cutouts.py`
- `public/assets/hero/guanmu-rock-natural-cutout.png`
- `public/assets/hero/guanmu-rock-binary-cutout.png`
- `project-assets/hero/guanmu-rock-natural-cutout.png`
- `project-assets/hero/guanmu-rock-binary-cutout.png`

## Verification

Latest verified commands:

```powershell
npm.cmd run build
npm.cmd run test:smoke
```

Latest Playwright interaction check:

- `scanning=true`
- `binaryOpacity=1`
- `particles=10`
- `overflow=false`
- `objectFit=contain`

Latest screenshots:

- `docs/design-references/local-preview/home-night-shrub-cutout-natural-v4.png`
- `docs/design-references/local-preview/home-night-shrub-cutout-binary-v4.png`
- `docs/design-references/local-preview/home-lineup-full-bleed-v1.png`
- `docs/design-references/local-preview/home-lineup-hover-data-card-v1.png`

## Latest Lineup Work

Homepage scrolling works lineup now uses full-bleed cover cards instead of padded white cards.

Current behavior:

- The card image fills the full card surface with no visible white frame.
- Category labels are removed from lineup cards.
- Bottom overlay uses white left-aligned text with a short single-line title and likes count.
- Hover pauses the marquee track.
- Hover scales the visual card surface to `1.15`.
- Hover shows a separate white data card below the cover with full title, likes, favorites, and shares.

Latest interaction check:

- `lineup-data-card opacity=1`
- `lineup-visual transform=matrix(1.15, 0, 0, 1.15, 0, 0)`
- `lineup-track animationPlayState=paused`

## Latest Screenshot Request Work

Applied the annotated homepage requests from `97ed5085415e35659aa70db67d4da81f.jpg`.

Current behavior:

- Top brand text is `灌木新媒体实验室`.
- The second product subnav row is removed from the homepage.
- Homepage hero no longer shows the `Guanmu New Media Lab` eyebrow or Apple-style subtitle line.
- Homepage lineup title is now `探索每一种文化题材`.
- Homepage lineup cards are smaller, showing about five cards at desktop width.
- Lineup hover pauses the marquee, scales the whole card to `1.15`, removes the active card radius, and joins the white data card directly below the cover.
- The old immersive feature section and metrics section are removed from the homepage.
- New `TEAM TRAJECTORY / 团队历程` homepage section exists.
- New local routes exist for team account pages and team work data pages:
  - `/trajectory/:teamSlug`
  - `/trajectory/:teamSlug/work/:workSlug`

Latest screenshots:

- `docs/design-references/local-preview/home-after-screenshot-requests-v1.png`
- `docs/design-references/local-preview/home-lineup-five-cards-v2.png`
- `docs/design-references/local-preview/home-lineup-hover-merged-card-v2.png`
- `docs/design-references/local-preview/home-team-trajectory-v2.png`
- `docs/design-references/local-preview/home-team-trajectory-hover-v1.png`
- `docs/design-references/local-preview/team-account-page-top-v1.png`
- `docs/design-references/local-preview/team-work-play-page-v1.png`

## Known Limitations

- The natural and binary hero images are not true material variants generated from one exact 3D render. They are visually similar but not pixel-perfect aligned.
- Current processing uses a white-background natural reference to extract a cleaner subject alpha, then uses the binary image as the reveal layer.
- A true perfect result would require one source 3D scene exported twice, or image generation with locked camera/composition and transparent background.

## Next Actions

- Open `http://127.0.0.1:5220/`, not `5212`, for visual review.
- Continue the `apple灌木` project from `src/main.js` and `src/styles.css`.
- Current visual direction is monochrome black / white / gray. Do not reintroduce blue UI accents.
- Current gallery layout is desktop 4 columns with taller vertical cover cards.
- Current homepage hero title is reduced by about 20%.
- Current homepage lineup hover behavior:
  - marquee pauses
  - card scales to `1.15`
  - top and bottom radii are preserved
  - data card is not clipped
  - fade mask is disabled during hover/focus
- Current team account page route example: `/trajectory/guocui`.
- Team account pages now use white account profile layout with account tabs, avatar, intro, metrics, account link, and representative work grid.
- Account avatars are project-local copies under `public/assets/accounts/` and `project-assets/accounts/`.
- If the user provides exact account metrics, replace pending values in `trajectoryItems` in `src/main.js`.
- If the user asks for closer matching to the account-page reference, tune `account-profile-shell`, `account-profile-board`, `account-sidebar`, and `account-work-grid` in `src/styles.css`.

## End Of Day 2026-05-08

Daily session log saved at:

- `docs/session-2026-05-08.md`

Latest successful verification:

```powershell
npm.cmd run build
npm.cmd run test:smoke
```

Latest important screenshots:

- `docs/design-references/local-preview/home-black-white-title-smaller-v1.png`
- `docs/design-references/local-preview/gallery-four-column-monochrome-v1.png`
- `docs/design-references/local-preview/home-lineup-hover-rounded-safe-v3.png`
- `docs/design-references/local-preview/team-account-white-layout-v2.png`
