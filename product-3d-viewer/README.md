# 3D product viewer

Scroll-driven, draggable 3D product configurator (a mug) built with Three.js.

## What it does

- Builds a full Three.js mug scene: body, inner wall, rim, handle, coffee, and shadow.
- The printed "context window" bar fills as the page scrolls, then the mug turns to reveal the logo.
- Drag to rotate the mug; it eases back on release.
- Changing the color rebuilds the canvas wrap texture (including the SVG logo tint).
- Falls back to a static product image if WebGL/Three.js fails to load.

## Files

| File | Role |
|---|---|
| `components/Mug.jsx` | React wrapper: scroll trigger, IntersectionObserver, drag handling, color state, fallback. |
| `components/Buy.jsx` | Provides `Swatches` for the color picker. |
| `lib/mugScene.js` | `createMugScene(canvas, firstColor)` builds the Three.js scene. |
| `lib/assets.js` | Loads the brand SVG for the wrap texture. |
| `lib/cart.jsx` | Add-to-cart. |
| `lib/data.js` | `products.mug` colors and price. |
| `lib/scroll.js` | `ScrollTrigger` and `reducedMotion`. |
| `styles.css` | Full design-system CSS. |

## Required npm packages

- `react`, `react-dom`
- `three`
- `gsap`, `lenis` (required by `lib/scroll.js`)

## Environment variables

None.

## Entry points / props

- `Mug` — no props (reads `products.mug` from `lib/data.js`).
- `createMugScene(canvas, firstColor)` — the reusable engine. Returns `{ setColor, resize, step, setProgress, setDrag, getDrag, dispose }`.

## Wiring

1. Copy this folder into your React + Vite project.
2. Install `react`, `react-dom`, `three`, `gsap`, `lenis`.
3. Provide a top-level `/assets` folder with a `brand/logo-mark.svg` and product images (or adapt `lib/assets.js`).
4. Provide a `CartProvider` ancestor and `lib/data.js` with a `products.mug` entry.
5. Import `styles.css`.
6. Render `<Mug />` inside a section that is at least a few viewport heights tall (the scene is sticky/scroll-driven).

## Notes

- Entangled with the scroll foundation (`ScrollTrigger`), the cart, and the `Swatches` export from `Buy.jsx`.
- `lib/mugScene.js` draws the "context window" label in the Cascadia Code font; it falls back to a system monospace if the font is missing.
- UI copy is English demo content; see `Mug.jsx` strings.
