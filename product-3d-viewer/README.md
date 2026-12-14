# 3D product viewer

Scroll-driven, draggable 3D product configurator (a mug) built with Three.js.

## What it does

- Builds a Three.js mug scene: body, inner wall, rim, handle, coffee, and shadow.
- The printed "context window" bar fills as the page scrolls, then the mug turns to reveal the logo.
- Drag to rotate the mug; it eases back on release.
- Changing the color rebuilds the canvas wrap texture, including the tinted SVG logo.
- Falls back to a static product image if WebGL/Three.js fails to load.

## Install and usage

Install the package as described in the [root README](../README.md#install), then import the named
exports and the bundled stylesheet. `Mug` needs a `CartProvider` ancestor and a scroll container
that is at least a few viewport heights tall, because the scene is sticky and scroll-driven:

```jsx
import { Mug, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

<CartProvider>
  <Mug />
</CartProvider>
```

`react` and `react-dom` are peer dependencies; `three`, `gsap` and `lenis` are installed with the
package. The brand SVG and product images are bundled into `dist`, so no `assets/` folder is needed.
The root `CartProvider` is shared with `Stickers` and `Hoodie`; wrap all of them once.

`Mug` takes no props.

## Source files

| File | Role |
|---|---|
| `components/Mug.jsx` | React wrapper: scroll trigger, observer, drag handling, color state, fallback. |
| `components/Buy.jsx` | Color swatches and add-to-cart block. |
| `lib/mugScene.js` | `createMugScene(canvas, firstColor)` builds the Three.js scene. |
| `lib/assets.js` | Thin adapter for the canonical resolver in `shared/assets.js`. |
| `lib/cart.jsx` | Thin adapter for the shared cart in `shared/cart.jsx`. |
| `lib/data.js` | `products.mug` colors and price. |
| `styles.css` | Design-system CSS (published as `merch-designer-components/styles.css`). |

## Advanced: source extraction

Copying this folder out of the repository is possible but not the supported path. The cart and asset
adapters resolve shared modules from `shared/`, and the artwork lives in `docs/assets/` and is
inlined into `dist` at build time. See the root README "Assets" section for the bundled asset list
and limits.

## Notes

- The scene is entangled with `ScrollTrigger` and the shared cart; `Swatches` comes from `Buy.jsx`.
- `lib/mugScene.js` draws the "context window" label in Cascadia Code with a system monospace
  fallback.
- UI copy is English demo content; see `Mug.jsx` strings.
- Lifecycle/disposal check: mount and unmount `Mug` 20 or more times (including React StrictMode
  remounts) and watch the console. `dispose()` releases the WebGL context with
  `renderer.forceContextLoss()`, guards double disposal, and scene initialization is deduplicated
  so no "Too many active WebGL contexts" warning or duplicate RAF loop should appear.
