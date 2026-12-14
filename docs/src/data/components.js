// package.json is the single source of truth for the version used in every
// install snippet, badge and footer. Vite resolves this JSON import from the
// repository root (docs/ is the Vite root).
import pkg from '../../../package.json'

export const VERSION = pkg.version
export const VERSION_TAG = `v${VERSION}`
export const REPOSITORY_URL = pkg.repository.url.replace(/\.git$/, '')

export const INSTALL_TARBALL =
  `npm install ${REPOSITORY_URL}/releases/download/${VERSION_TAG}/merch-designer-components-${VERSION}.tgz`

export const INSTALL_GIT =
  `npm install github:RamezHany/merch-designer-components#${VERSION_TAG}`

export const ROOT_EXAMPLE = `import {
  Hero,
  Stickers,
  Mug,
  Hoodie,
  CartProvider,
} from 'merch-designer-components'
import 'merch-designer-components/styles.css'

export default function App() {
  return (
    <CartProvider>
      <Hero ready={true} />
      <Hoodie />
      <Mug />
      <Stickers />
    </CartProvider>
  )
}`

export const COMPONENTS = {
  hero: {
    id: 'hero',
    name: 'Hero',
    folder: 'hero-design-canvas',
    needsCart: false,
    summary:
      'Floating product layers with pointer parallax, drag-and-throw springs, smart alignment guides, and an inspector.',
    props: [
      {
        name: 'ready',
        type: 'boolean',
        required: 'No',
        description:
          'Gates the intro animation. Pass true once any preloader has finished.',
      },
    ],
    code: `import { Hero } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

export default function HeroSection() {
  return <Hero ready={true} />
}`,
    requirements: [
      'Peer dependencies: react@^19, react-dom@^19. Runtime dependencies: gsap.',
      'Does not require CartProvider.',
      'Pass ready={true} once your preloader has finished to trigger the GSAP entrance stagger.',
      'Required /assets files: cutouts/{tee,hoodie,mug}.webp and print/sticker-{aaa,key-enter,key-cmdz,typing}.svg.',
      'Try dragging and throwing any layer on the canvas to test spring physics, snap guides, and the live layer inspector.',
    ],
  },
  stickers: {
    id: 'stickers',
    name: 'Stickers',
    folder: 'drag-drop-configurator',
    needsCart: true,
    summary:
      'Drag stickers onto a laptop lid with undo/reset, keyboard shortcuts, and an on-lid counter.',
    props: [],
    code: `import { Stickers, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

export default function StickersSection() {
  return (
    <CartProvider>
      <Stickers />
    </CartProvider>
  )
}`,
    requirements: [
      'Must be wrapped in CartProvider (exported from the package root or drag-drop-configurator/lib/cart.jsx).',
      'Keyboard shortcuts work while the section is in view: Cmd/Ctrl+Z (Undo), Esc (Reset), Enter (Add pack to cart).',
      'Switches automatically between wide desktop and tall mobile (<= 760px) board layouts.',
      'Required /assets files: print/sticker-{key-cmdz,key-esc,key-enter,typing,skeleton,aaa}.svg.',
    ],
  },
  mug: {
    id: 'mug',
    name: 'Mug',
    folder: 'product-3d-viewer',
    needsCart: true,
    summary:
      'Scroll-driven, draggable 3D mug (Three.js) with a color-configurable wrap texture and static photo fallback.',
    props: [],
    code: `import { Mug, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

export default function MugSection() {
  return (
    <CartProvider>
      <Mug />
    </CartProvider>
  )
}`,
    requirements: [
      'Requires WebGL support for the interactive Three.js 3D scene; automatically falls back to static product photos if WebGL initialization fails.',
      'Must be wrapped in CartProvider.',
      'Scroll-driven sticky stage (320vh tall): scroll down to fill the "context window" bar and rotate the mug, or drag directly on the canvas.',
      'Ensure ancestor containers do not apply overflow: hidden so position: sticky remains active.',
      'Required /assets files: brand/logo-mark.svg and products/mug-{matte-black,white,accent-blue}.webp.',
    ],
  },
  hoodie: {
    id: 'hoodie',
    name: 'Hoodie',
    folder: 'product-360-viewer',
    needsCart: true,
    summary:
      '360 degree turn-around video, color swatches with crossfade, and a draggable selection playground.',
    props: [],
    code: `import { Hoodie, CartProvider } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

export default function HoodieSection() {
  return (
    <CartProvider>
      <Hoodie />
    </CartProvider>
  )
}`,
    requirements: [
      'Must be wrapped in CartProvider.',
      'Color swatches crossfade between still garment images and update the SelectionDemo board ink contrast.',
      'Drag any of the four blue selection handles on the preview square to resize the logo and watch it spring back on release.',
      'Bundled assets include brand/logo-mark.svg, products/hoodie-{black,white,heather-grey,burgundy,navy}.webp and the video poster. The 360° MP4 is optional; without it the button shows an explicit unavailable state and keeps the selected color.',
    ],
  },
}

export const COMPONENT_LIST = [
  COMPONENTS.hero,
  COMPONENTS.stickers,
  COMPONENTS.mug,
  COMPONENTS.hoodie,
]
