import type { ReactElement, ReactNode } from 'react'

export interface HeroProps {
  /**
   * Gates the intro animation. Pass `true` once any preloader has finished.
   */
  ready?: boolean
}

export interface CartProviderProps {
  children?: ReactNode
}

export interface CartItem {
  key: string
  product: string
  color: string
  size: string | null
  qty: number
}

export interface CartToast {
  id: number
  text: string
}

export interface CartContextValue {
  items: CartItem[]
  count: number
  total: number
  open: boolean
  toast: CartToast | null
  setOpen: (open: boolean) => void
  add: (product: string, color: string, size?: string | null) => void
  changeQty: (key: string, delta: number) => void
  remove: (key: string) => void
  clear: () => void
}

/**
 * Interactive hero / live design canvas with floating product layers,
 * pointer parallax, drag-and-throw springs, smart alignment guides, and an inspector.
 */
export declare function Hero(props: HeroProps): ReactElement

/**
 * Drag-and-drop sticker placement configurator on a laptop lid with undo/reset,
 * keyboard shortcuts (`Cmd/Ctrl+Z`, `Esc`, `Enter`), and an on-lid counter.
 */
export declare function Stickers(): ReactElement

/**
 * Scroll-driven, draggable 3D mug viewer built with Three.js with color swatches
 * and static photo fallback when WebGL is unavailable.
 */
export declare function Mug(): ReactElement

/**
 * Product media block with a 360-degree turn-around video, color crossfade,
 * and an interactive selection playground that springs back on release.
 */
export declare function Hoodie(): ReactElement

/**
 * Single shared cart provider for `Stickers`, `Mug`, and `Hoodie`.
 */
export declare function CartProvider(props: CartProviderProps): ReactElement

/**
 * Access the shared cart context. Returns null outside a `CartProvider`.
 */
export declare function useCart(): CartContextValue | null
