import { createElement } from 'react'
import './hero-design-canvas/styles.css'
import { CartProvider as StickersCartProvider } from './drag-drop-configurator/lib/cart.jsx'
import { CartProvider as MugCartProvider } from './product-3d-viewer/lib/cart.jsx'
import { CartProvider as HoodieCartProvider } from './product-360-viewer/lib/cart.jsx'

export { default as Hero } from './hero-design-canvas/components/Hero.jsx'
export { default as Stickers } from './drag-drop-configurator/components/Stickers.jsx'
export { default as Mug } from './product-3d-viewer/components/Mug.jsx'
export { default as Hoodie } from './product-360-viewer/components/Hoodie.jsx'

/**
 * Root CartProvider composing the feature cart providers so all cart-enabled
 * components (Stickers, Mug, Hoodie) work under a single root provider.
 */
export function CartProvider({ children }) {
  return createElement(
    HoodieCartProvider,
    null,
    createElement(
      MugCartProvider,
      null,
      createElement(StickersCartProvider, null, children),
    ),
  )
}
