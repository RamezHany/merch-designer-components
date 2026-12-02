# 360° product viewer

Product media with a 360° turn-around video, color crossfade, and an interactive selection playground.

## What it does

- Media block with still images per color and a `360°` button that plays a turn-around video.
- Color swatches crossfade the still image and update the selection playground colors.
- `SelectionDemo` is a draggable selection box: four handles resize it, the size label updates, and it springs back on release.

## Files

| File | Role |
|---|---|
| `components/Hoodie.jsx` | Default `Hoodie` and local `SelectionDemo`. |
| `components/Buy.jsx` | Add-to-cart block below the media. |
| `lib/assets.js` | Resolves product images and the turn-around video. |
| `lib/data.js` | `products.hoodie` colors and price. |
| `lib/scroll.js` | `gsap` and `reducedMotion`. |
| `styles.css` | Full design-system CSS. |

## Required npm packages

- `react`, `react-dom`
- `gsap` (the `SelectionDemo` spring-back tween; `lib/scroll.js` re-exports it)
- `lenis` (required by `lib/scroll.js`)

## Environment variables

None.

## Entry points / props

- `Hoodie` — no props (reads `products.hoodie`).
- `SelectionDemo({ color })` — local interactive demo; not exported.

## Wiring

1. Copy this folder into your React + Vite project.
2. Install `react`, `react-dom`, `gsap`, `lenis`.
3. Provide a top-level `/assets` folder with `products/hoodie-*.webp` and `video/hoodie-turn.mp4` (or adapt `lib/assets.js`).
4. Provide `lib/data.js` with a `products.hoodie` entry and a `CartProvider` ancestor.
5. Import `styles.css`.
6. Render `<Hoodie />`.

## Notes

- Entangled with `Buy.jsx`, the asset loader, and GSAP.
- The `SelectionDemo` is a bespoke interactive joke; the reusable core is the media + 360° turn + color crossfade.
- UI copy is English demo content; see `Hoodie.jsx`.
