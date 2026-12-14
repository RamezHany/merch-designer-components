# 360° product viewer

Product media with a 360° turn-around video, color crossfade, and an interactive selection playground.

## What it does

- Media block with still images per color and a `360°` button that plays a turn-around video.
- Color swatches crossfade the still image and update the selection playground colors.
- `SelectionDemo` is a draggable selection box: four handles resize it, the size label updates, and it springs back on release.

## Install and usage

Install the package as described in the [root README](../README.md#install), then import the named
exports and the bundled stylesheet. `Hoodie` needs a `CartProvider` ancestor:

```jsx
import { Hoodie, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

<CartProvider>
  <Hoodie />
</CartProvider>
```

`react` and `react-dom` are peer dependencies; `gsap`, `lenis` and `three` are installed with the
package. Product images and the video poster are bundled into `dist`, so no `assets/` folder is
needed. The root `CartProvider` is shared with `Stickers` and `Mug`; wrap all of them once.

`Hoodie` takes no props.

## Source files

| File | Role |
|---|---|
| `components/Hoodie.jsx` | Default `Hoodie` and local `SelectionDemo`. |
| `components/Buy.jsx` | Add-to-cart block below the media. |
| `lib/assets.js` | Thin adapter for the canonical resolver in `shared/assets.js`. |
| `lib/data.js` | `products.hoodie` colors and price. |
| `styles.css` | Design-system CSS (published as `merch-designer-components/styles.css`). |

## Advanced: source extraction

Copying this folder out of the repository is possible but not the supported path. The cart and asset
adapters resolve shared modules from `shared/`, and the artwork lives in `docs/assets/` and is
inlined into `dist` at build time. See the root README "Assets" section for the bundled asset list
and limits.

## Notes

- The `SelectionDemo` is a bespoke interactive joke; the reusable core is the media + 360° turn +
  color crossfade.
- UI copy is English demo content; see `Hoodie.jsx`.
