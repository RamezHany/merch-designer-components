import type { ReactElement, ReactNode } from 'react'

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

export interface CartProviderProps {
  children?: ReactNode
}

export declare function CartProvider(props: CartProviderProps): ReactElement

export declare function useCart(): CartContextValue | null
