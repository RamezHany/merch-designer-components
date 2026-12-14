<p align="center">
  <img src="assets/banner.svg" width="100%" alt="merch-designer-components — four interactive React merch designer components"/>
</p>

<p align="center">
  <a href="https://github.com/sponsors/RamezHany"><img src="https://img.shields.io/badge/Sponsor-My%20open%20source-%23EA4AAA?style=for-the-badge&logo=githubsponsors&logoColor=white" alt="GitHub Sponsors"/></a>
  <a href="https://github.com/RamezHany/merch-designer-components"><img src="https://img.shields.io/badge/Star-on%20GitHub-181717?style=for-the-badge&logo=github&logoColor=white" alt="Star on GitHub"/></a>
</p>

# merch-designer-components

![Version](https://img.shields.io/github/v/tag/RamezHany/merch-designer-components?style=flat-square&label=version&color=2E7CFF)
![License](https://img.shields.io/badge/license-MIT-111111?style=flat-square&labelColor=eae2cc)

A reusable React 19 component library extracted from a production merch storefront.
It packages four interactive "designer" features that focus on drawing on, sticking to, and
viewing products:

| Export | Feature | Summary |
|---|---|---|
| `Hero` | `hero-design-canvas` | Floating product layers with pointer parallax, drag-and-throw springs, smart alignment guides, and an inspector. |
| `Stickers` | `drag-drop-configurator` | Drag stickers onto a laptop lid with undo/reset, keyboard shortcuts, and an on-lid counter. |
| `Mug` | `product-3d-viewer` | Scroll-driven, draggable 3D product (Three.js) with a color-configurable wrap texture and photo fallback. |
| `Hoodie` | `product-360-viewer` | 360 degree turn-around video, color crossfade, and a draggable "selection" playground. |
| `CartProvider` | Root context wrapper | Single shared cart provider for `Stickers`, `Mug`, and `Hoodie`. |

The components are written in plain JSX (JavaScript), like the source project, and are built
with Vite into ESM, CJS, CSS, and TypeScript declarations (`dist/`). Each feature folder keeps
its own copies of the small shared modules (`assets.js`, `cart.jsx`, `data.js`, `scroll.js`,
`Buy.jsx`) so the folders stay self-contained.

## Install

Peer dependencies: `react` (`^19.0.0`) and `react-dom` (`^19.0.0`). Runtime dependencies
(`gsap`, `lenis`, `three`) are installed automatically with the package.

Install directly from the Git repository, pinned to a tag or commit. The package's `prepare`
script builds `dist/` during install, so no prebuilt artifacts are required:

```bash
npm install github:RamezHany/merch-designer-components#v<version>
```

Replace `<version>` with the release you want (the docs site shows the exact current command,
derived from `package.json`). Any tag or commit works. Alternatively, install a release tarball:

```bash
npm install https://github.com/RamezHany/merch-designer-components/releases/download/v<version>/merch-designer-components-<version>.tgz
```

## Documentation site

An interactive Vite + React documentation and showcase site lives in [`docs/`](docs/):

- **Overview**: Install instructions and root-import usage.
- **Live component pages**: Interactive full-width demos, props tables, copyable code snippets,
  and requirement notes for `Hero`, `Stickers`, `Mug`, and `Hoodie`.

Run it locally or build it for static hosting:

```bash
npm install --prefix docs
npm run docs:dev
npm run docs:build
```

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
import 'merch-designer-components/styles.css'

<Hero ready={true} />
```

### `Stickers`

Drag-and-drop sticker placement on a laptop lid. Supports responsive layouts, undo (`Cmd/Ctrl+Z`),
reset (`Escape`), buy (`Enter`), and an on-lid counter.

Props: none.

```jsx
import { Stickers, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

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
import { Mug, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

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
import { Hoodie, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

<CartProvider>
  <Hoodie />
</CartProvider>
```

## Full example

`Hero` has no cart dependency. Wrapping the app in the root `CartProvider` provides cart state
for `Stickers`, `Mug`, and `Hoodie` in one place:

```jsx
import {
  Hero,
  Stickers,
  Mug,
  Hoodie,
  CartProvider,
} from 'merch-designer-components'
import 'merch-designer-components/styles.css'

export default function Store() {
  return (
    <CartProvider>
      <Hero ready={true} />
      <Hoodie />
      <Mug />
      <Stickers />
    </CartProvider>
  )
}
```

Legacy deep subpath imports (such as `merch-designer-components/drag-drop-configurator/lib/cart.jsx`
or `merch-designer-components/product-360-viewer`) remain supported via `package.json` `exports`.

## Styles

Import the bundled design-system stylesheet once at your app entry point:

```jsx
import 'merch-designer-components/styles.css'
```

Per-folder stylesheet paths (for example `merch-designer-components/product-360-viewer/styles.css`)
also resolve to the bundled stylesheet. The stylesheet expects font files at `../assets/fonts/`
(falls back to system sans/monospace fonts if absent).

## Assets

No asset setup is required. All artwork, video posters, and SVGs are bundled into the published
package by the build: each asset is inlined as a data URL, and raw SVGs are inlined as strings, so
`asset()` and `rawSvg()` resolve out of the box in any consumer app (ESM or CJS). The documented
imports above are all you need — do not copy an `assets/` folder into your project.

Bundled assets by component:

- `Hero`: `cutouts/{tee,hoodie,mug}.webp` and `print/sticker-{aaa,key-enter,key-cmdz,typing}.svg`.
- `Stickers`: `print/sticker-{key-cmdz,key-esc,key-enter,typing,skeleton,aaa}.svg`.
- `Mug`: `brand/logo-mark.svg` and `products/mug-{matte-black,white,accent-blue}.webp`.
- `Hoodie`: `brand/logo-mark.svg`, `products/hoodie-{black,white,heather-grey,burgundy,navy}.webp`, and `video/hoodie-turn.mp4` (poster is `video/hoodie-turn-poster.webp`).

## Build

```bash
npm install
npm run build
```

The build emits ESM (`dist/index.js`), CJS (`dist/index.cjs`), CSS (`dist/styles.css`),
TypeScript declarations (`dist/index.d.ts`), and subpath bundles in `dist/`. `react`,
`react-dom`, `three`, `gsap`, and `lenis` are kept external and not bundled.

## Notes and limitations

- All cart-enabled components share one canonical cart context (`shared/cart.jsx`). The root
  `CartProvider` and each feature's `lib/cart.jsx` subpath are thin adapters of it, so adds from
  `Stickers`, `Mug`, and `Hoodie` land in a single cart with one correct count and total.
  Persisted items are validated on load and stored under the versioned `demo-store-cart:v2` key,
  so malformed or older payloads cannot break the cart.
- All artwork is bundled into `dist` (see "Assets" above); `docs/assets/` holds the source artwork
  used by the documentation showcase and the library build.
- UI copy in the components uses neutral English demo content (Demo Store).

## License

[MIT](LICENSE)
