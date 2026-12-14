import { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { products } from './data.js'
import { createCartStore, STORAGE_KEY } from './cart-store.js'

// One canonical cart context. Every feature subpath re-exports this provider,
// so adds from Stickers, Mug and Hoodie land in the same state and a single
// versioned localStorage key is written once.

const CartContext = createContext(null)
const store = createCartStore(products)

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(store.reducer, undefined, () => store.load(globalThis.localStorage))
  const [open, setOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const timer = useRef()

  useEffect(() => {
    try {
      globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify(items))
    } catch {
      /* storage unavailable: the cart still works for this visit */
    }
  }, [items])

  useEffect(() => () => clearTimeout(timer.current), [])

  const value = useMemo(() => {
    const { count, total } = store.totals(items)
    return {
      items,
      count,
      total,
      open,
      toast,
      setOpen,
      add(product, color, size) {
        if (!products[product]) return
        dispatch({ type: 'add', product, color, size })
        clearTimeout(timer.current)
        setToast({ id: Date.now(), text: `${products[product].name} added to cart` })
        timer.current = setTimeout(() => setToast(null), 2200)
      },
      changeQty: (key, delta) => dispatch({ type: 'qty', key, delta }),
      remove: (key) => dispatch({ type: 'remove', key }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [items, open, toast])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
