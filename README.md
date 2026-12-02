# merch-designer-components

A private, reusable React component library extracted from the Yehia Tech merch storefront.
It packages four interactive "designer" features that focus on drawing on, sticking to, and
viewing products:

| Export | Feature | Summary |
|---|---|---|
| `Hero` | `hero-design-canvas` | Floating product layers with pointer parallax, drag-and-throw springs, smart alignment guides, and an inspector. |
| `Stickers` | `drag-drop-configurator` | Drag stickers onto a laptop lid with undo/reset, keyboard shortcuts, and an on-lid counter. |
| `Mug` | `product-3d-viewer` | Scroll-driven, draggable 3D product (Three.js) with a color-configurable wrap texture and photo fallback. |
| `Hoodie` | `product-360-viewer` | 360 degree turn-around video, color crossfade, and a draggable "selection" playground. |

The components are written in plain JSX (JavaScript), like the source project, and are built
with Vite. Each feature folder is copied verbatim and keeps its own copies of the small shared
modules (`assets.js`, `cart.jsx`, `data.js`, `scroll.js`, `Buy.jsx`) so the folders stay
self-contained.

## Install

The library is private, so install it from Git rather than the npm registry:

```bash
npm install <your-git-url>
```

The runtime dependencies are declared in `package.json` and are the same versions used by the
source project: `react`, `react-dom`, `gsap`, `lenis`, and `three`.

## Components and props

### `Hero`

An interactive hero / "live design canvas". Floating product layers follow the pointer with
parallax and react to scroll; layers can be grabbed and thrown with spring physics, snap to
selection, and show alignment guides.

Props:

| Prop | Type | Required | Description |
|---|---|---|---|
| `ready` | `boolean` | No | Gates the intro animation. Pass `true` once any preloader has finished. |

```jsx
import { Hero } from 'merch-designer-components'

<Hero ready={true} />
```

### `Stickers`

Drag-and-drop sticker placement on a laptop lid. Supports responsive layouts, undo (`Cmd/Ctrl+Z`),
reset (`Escape`), buy (`Enter`), and an on-lid counter.

Props: none.

```jsx
import { Stickers } from 'merch-designer-components'
import { CartProvider } from 'merch-designer-components/drag-drop-configurator/lib/cart.jsx'

<CartProvider>
  <Stickers />
</CartProvider>
```

### `Mug`

A scroll-driven, draggable 3D mug built with Three.js. The printed "context window" bar fills as
the page scrolls, the mug turns to reveal the logo, and color changes rebuild the wrap texture.
Falls back to a static image if WebGL/Three.js fails.

Props: none.

```jsx
import { Mug } from 'merch-designer-components'
import { CartProvider } from 'merch-designer-components/product-3d-viewer/lib/cart.jsx'

<CartProvider>
  <Mug />
</CartProvider>
```

### `Hoodie`

A product media block with a `360 degree` button that plays a turn-around video, color swatches
that crossfade still images, and an interactive "selection playground" that springs back on
release.

Props: none.

```jsx
import { Hoodie } from 'merch-designer-components'
import { CartProvider } from 'merch-designer-components/product-360-viewer/lib/cart.jsx'

<CartProvider>
  <Hoodie />
</CartProvider>
```

## Full example

`Hero` has no cart dependency. `Stickers`, `Mug`, and `Hoodie` each read the cart through their
own copy of the cart context, so wrap each one in its matching `CartProvider` (the providers can
be nested):

```jsx
import { Hero, Stickers, Mug, Hoodie } from 'merch-designer-components'
import { CartProvider as StickersCart } from 'merch-designer-components/drag-drop-configurator/lib/cart.jsx'
import { CartProvider as MugCart } from 'merch-designer-components/product-3d-viewer/lib/cart.jsx'
import { CartProvider as HoodieCart } from 'merch-designer-components/product-360-viewer/lib/cart.jsx'

export default function Store() {
  return (
    <HoodieCart>
      <MugCart>
        <StickersCart>
          <Hero ready />
          <Hoodie />
          <Mug />
          <Stickers />
        </StickersCart>
      </MugCart>
    </HoodieCart>
  )
}
```

## Styles

Each feature folder contains a `styles.css` that is a full copy of the design-system CSS (the four
copies are identical). Import one of them once in your app:

```jsx
import 'merch-designer-components/product-360-viewer/styles.css'
```

The stylesheet expects the fonts at `../assets/fonts/` (see below).

## Assets

The components load artwork, video, and SVGs from a top-level `/assets` folder through Vite's
`import.meta.glob` (see each folder's `lib/assets.js`). Assets are not bundled in this package;
provide them in your project or adapt `assets.js` to your own paths. Required assets:

- `Hero`: `cutouts/{tee,hoodie,mug}.webp` and `print/sticker-{aaa,key-enter,key-cmdz,typing}.svg`.
- `Stickers`: `print/sticker-{key-cmdz,key-esc,key-enter,typing,skeleton,aaa}.svg`.
- `Mug`: `brand/logo-mark.svg` and `products/mug-{matte-black,white,yellow}.webp`.
- `Hoodie`: `brand/logo-mark.svg`, `products/hoodie-{black,white,heather-grey,burgundy,navy}.webp`, and `video/hoodie-turn.{mp4,png}` (poster is `video/hoodie-turn-poster.webp`).

## Build

```bash
npm install
npm run build
```

The build emits an ES module bundle at `dist/index.js`. `react`, `react-dom`, `three`, `gsap`,
and `lenis` are kept as external dependencies, not bundled.

## Notes and limitations

- Each feature folder ships its own copy of the cart context (`lib/cart.jsx`). The copies are
  identical in logic and share the same `localStorage` key, so they stay consistent across page
  reloads, but they do not live-sync with each other within a single session.
- Assets are not included (see "Assets" above).
- UI copy in the components is Arabic, matching the original storefront.
