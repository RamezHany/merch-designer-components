// Framework-free cart state helpers shared by every feature cart adapter.
// Keeping the reducer and storage validation here makes them independently
// testable and guarantees all subpath providers use the same store format.

// Versioned so payloads written by older, unvalidated builds are ignored.
export const STORAGE_KEY = 'demo-store-cart:v2'

export function createCartStore(catalog) {
  function valid(item) {
    return !!(
      item &&
      typeof item === 'object' &&
      typeof item.product === 'string' &&
      catalog[item.product] &&
      typeof item.color === 'string' &&
      item.color.length > 0 &&
      typeof item.qty === 'number' &&
      Number.isFinite(item.qty) &&
      item.qty >= 1 &&
      (item.size === null || typeof item.size === 'string') &&
      typeof item.key === 'string' &&
      item.key.length > 0
    )
  }

  function sanitize(saved) {
    if (!Array.isArray(saved)) return []
    return saved
      .filter(valid)
      .map((item) => ({
        key: item.key,
        product: item.product,
        color: item.color,
        size: item.size ?? null,
        qty: Math.floor(item.qty),
      }))
  }

  function load(storage) {
    try {
      return sanitize(JSON.parse(storage?.getItem(STORAGE_KEY) || '[]'))
    } catch {
      return []
    }
  }

  function reducer(items, action) {
    switch (action.type) {
      case 'add': {
        if (!catalog[action.product]) return items
        const color = typeof action.color === 'string' && action.color ? action.color : 'default'
        const size = typeof action.size === 'string' && action.size ? action.size : null
        const key = [action.product, color, size || ''].join('|')
        const found = items.find((i) => i.key === key)
        if (found) return items.map((i) => (i.key === key ? { ...i, qty: i.qty + 1 } : i))
        return [...items, { key, product: action.product, color, size, qty: 1 }]
      }
      case 'qty':
        return items
          .map((i) => (i.key === action.key ? { ...i, qty: i.qty + action.delta } : i))
          .filter((i) => Number.isFinite(i.qty) && i.qty > 0)
      case 'remove':
        return items.filter((i) => i.key !== action.key)
      case 'clear':
        return []
      default:
        return items
    }
  }

  function totals(items) {
    return items.reduce(
      (acc, item) => {
        const price = catalog[item.product]?.price
        acc.count += item.qty
        if (typeof price === 'number' && Number.isFinite(price)) acc.total += item.qty * price
        return acc
      },
      { count: 0, total: 0 },
    )
  }

  return { sanitize, load, reducer, totals }
}
