# Apple Music Lineup Loop

## Source

- Reference video: `project-assets/reference-video/apple-music-lineup-reference.mp4`
- Contact sheet: `docs/design-references/apple-music-lineup/contact-sheet.jpg`
- Video facts: 1920x1080, 60fps, 10.6s

## Local Reproduction

- Homepage section: `lineup-section`
- Component classes: `lineup-loop`, `lineup-track`, `lineup-card`
- Behavior: continuous horizontal product-card drift
- Hover: pauses the loop
- Reduced motion: loop animation is disabled
- Data: uses local `works.json`, each card links to a real local `/work/:slug` detail route

## Assetized Motion

Saved to `website-reproduction-system/motion-library/marquee/apple-music-loop/`.
