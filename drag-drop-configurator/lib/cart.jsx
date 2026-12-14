// Thin adapter: all features and the root provider share one canonical cart
// store in shared/cart.jsx, so cross-feature adds are never overwritten.
export { CartProvider, useCart } from '../../shared/cart.jsx'
