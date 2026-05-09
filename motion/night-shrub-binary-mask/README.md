# Night Shrub Binary Mask

## Purpose

Homepage hero interaction for `apple灌木`. The visible layer is a night-lit floating moss rock with shrubs. The hidden layer is the same composition rendered as bright binary code. Pointer hover and movement reveal the binary layer through a soft circular mask and emit small `0` / `1` particles.

## Source Assets

| Role | Project path | Source note |
| --- | --- | --- |
| Natural night rock | `public/assets/hero/guanmu-rock-natural-dark.png` | Copied from user-provided reference image |
| Light rock reference | `public/assets/hero/guanmu-rock-natural-light.png` | Copied for future lighting comparison, not rendered now |
| Binary material rock | `public/assets/hero/guanmu-rock-binary.png` | Copied from user-provided binary material image |
| Mood reference | `public/assets/hero/night-shrub-mood-reference.jpg` | Copied as visual direction reference, not rendered now |

## Interaction

- Trigger: pointer enter and pointer move inside `.shrub-crown`.
- Reveal: CSS `mask-image` / `-webkit-mask-image` follows pointer position.
- Feedback: a scan ring tracks the pointer.
- Particles: JavaScript appends short-lived `span` elements with `0` or `1`, rising upward and drifting outward.
- Idle motion: the whole shrub rock floats subtly; leaf highlights sway with a low-opacity overlay.
- Reduced motion: floating animation is disabled and the binary layer becomes statically visible.

## Implementation

- Markup: `src/main.js` `bioMaskScene()`
- Binding: `src/main.js` `initBioMaskScenes()` and `emitBinaryParticles()`
- Styles: `src/styles.css` `.bio-mask-scene`, `.shrub-crown`, `.bio-binary-image`, `.bio-particles`

## Verification

- Build: `npm.cmd run build`
- Smoke test: `npm.cmd run test:smoke`
- Screenshot natural state: `docs/design-references/local-preview/home-night-shrub-natural-v3.png`
- Screenshot scanning state: `docs/design-references/local-preview/home-night-shrub-binary-mask-v3.png`
- Runtime check: `scanning=true`, `binaryOpacity=1`, `particles=14`, `overflow=false`
