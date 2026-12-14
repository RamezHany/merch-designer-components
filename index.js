import './hero-design-canvas/styles.css'

export { default as Hero } from './hero-design-canvas/components/Hero.jsx'
export { default as Stickers } from './drag-drop-configurator/components/Stickers.jsx'
export { default as Mug } from './product-3d-viewer/components/Mug.jsx'
export { default as Hoodie } from './product-360-viewer/components/Hoodie.jsx'

// One canonical cart context is shared by all cart-enabled components. It is
// re-exported here and from every feature's lib/cart.jsx subpath, so wrapping
// the app once in this provider keeps Stickers, Mug and Hoodie items together.
export { CartProvider, useCart } from './shared/cart.jsx'
