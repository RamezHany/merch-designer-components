// Developer-facing content shared by the React docs and the build-time
// prerender/JSON-LD validation, so visible text and structured data stay in sync.

export const FAQ = [
  {
    q: 'How do I install merch-designer-components?',
    a: 'Install from the Git repository with npm install github:RamezHany/merch-designer-components#v1.0.1, or install a release tarball. The package prepare script builds dist during a Git install.',
  },
  {
    q: 'Do I need a CartProvider?',
    a: 'Only Stickers, Mug and Hoodie need a CartProvider ancestor. Hero has no cart dependency. The root CartProvider is shared, so wrap all cart-enabled components once.',
  },
  {
    q: 'Do I need to copy an assets folder into my project?',
    a: 'No. All artwork, video posters and SVGs are bundled into dist as data URLs at build time, so asset() and rawSvg() resolve with no consumer setup.',
  },
  {
    q: 'What happens if WebGL is unavailable for the Mug?',
    a: 'The Mug component detects a failed Three.js scene and renders a static product photo instead, so the page stays usable without WebGL.',
  },
  {
    q: 'Which React version is required?',
    a: 'React 19 and react-dom 19 are peer dependencies. gsap, lenis and three are installed automatically with the package.',
  },
]

export const COMPARISON = [
  {
    alternative: 'Generic UI kits',
    offers: 'Broad component catalogs and design systems.',
    tradeoff: 'No ready-made merch canvas, sticker, 3D mug or 360 viewer; you assemble the interactions yourself.',
  },
  {
    alternative: 'Hand-rolled Three.js + GSAP',
    offers: 'Full control over the 3D scene and animation timeline.',
    tradeoff: 'You write and maintain the scene, wrap texture, scroll logic and accessibility handling.',
  },
  {
    alternative: 'Single-purpose product viewers',
    offers: 'Focused 360 or 3D presentation.',
    tradeoff: 'Usually one interaction only; this library ships canvas, sticker, 3D and 360 features together with a shared cart.',
  },
]
