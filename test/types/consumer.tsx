// A tiny consumer fixture compiled against the published declarations. It is
// type-checked in CI after npm run build, so declaration drift fails the gate.
import {
  CartProvider,
  Hero,
  Hoodie,
  Mug,
  Stickers,
  useCart,
} from 'merch-designer-components'
import type { CartProviderProps, HeroProps } from 'merch-designer-components'
import type { CartItem, CartContextValue } from 'merch-designer-components/drag-drop-configurator/lib/cart.jsx'
import type { HeroProps as SubpathHeroProps } from 'merch-designer-components/hero-design-canvas'

const heroProps: HeroProps = { ready: true }
const subpathHeroProps: SubpathHeroProps = { ready: false }
const items: CartItem[] = []

function readCart(cart: CartContextValue | null): number {
  return cart ? cart.count : items.length
}

export function App(props: CartProviderProps) {
  const cart = useCart()
  const count = readCart(cart)
  return (
    <CartProvider {...props}>
      <Hero {...heroProps} />
      <Hero {...subpathHeroProps} />
      <Stickers />
      <Mug />
      <Hoodie />
      <span>{count}</span>
    </CartProvider>
  )
}
