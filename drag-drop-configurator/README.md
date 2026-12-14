# Drag-and-drop configurator

Drag stickers onto a laptop lid with undo/reset, keyboard shortcuts, and an on-lid counter.

## What it does

- Drag-and-drop placement with responsive layouts (wide vs. tall).
- Undo (`⌘Z`), reset (`Esc`), and buy (`Enter`) via real keys while the section is in view.
- A counter shows how many stickers are on the lid.
- The buy action adds the pack to the shared cart.

## Install and usage

Install the package as described in the [root README](../README.md#install), then import the named
exports and the bundled stylesheet. `Stickers` needs a `CartProvider` ancestor:

```jsx
import { Stickers, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

<CartProvider>
  <Stickers />
</CartProvider>
```

`react` and `react-dom` are peer dependencies; `gsap`, `lenis` and `three` are installed with the
package. All sticker SVGs are bundled into `dist`, so no `assets/` folder is needed. The root
`CartProvider` is shared with `Mug` and `Hoodie`; wrap all of them once.

`Stickers` takes no props.

## Source files

| File | Role |
|---|---|
| `components/Stickers.jsx` | The configurator. |
| `lib/assets.js` | Thin adapter for the canonical resolver in `shared/assets.js`. |
| `lib/cart.jsx` | Thin adapter for the shared cart in `shared/cart.jsx`. |
| `lib/data.js` | `products.stickers`, `stickers`, `CURRENCY`. |
| `styles.css` | Design-system CSS (published as `merch-designer-components/styles.css`). |

## Advanced: source extraction

Copying this folder out of the repository is possible but not the supported path. The cart and
asset adapters resolve shared modules from `shared/`, and the artwork lives in `docs/assets/` and is
inlined into `dist` at build time. See the root README "Assets" section for the bundled asset list
and limits.

## Notes

- The layout constants (`LAYOUTS`, `TILT`) are bespoke to six stickers; the drag + undo + keyboard
  pattern is the reusable part.
- UI copy is English demo content; see `lib/data.js` and `Stickers.jsx`.
