// Docs-only barrel. Importing the package root here would make Rollup hoist
// Mug (and its Three.js scene) into the initial chunk because index.js
// re-exports it. The public exports are covered by CI typecheck/pack checks.
export { default as Hero } from '../../hero-design-canvas/components/Hero.jsx'
export { default as Stickers } from '../../drag-drop-configurator/components/Stickers.jsx'
export { default as Hoodie } from '../../product-360-viewer/components/Hoodie.jsx'
export { CartProvider } from '../../shared/cart.jsx'
