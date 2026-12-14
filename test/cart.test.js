import test from 'node:test'
import assert from 'node:assert/strict'
import { createCartStore, STORAGE_KEY } from '../shared/cart-store.js'

const catalog = {
  hoodie: { name: 'Everyday Hoodie', price: 60 },
  mug: { name: 'Ceramic Mug', price: 20 },
  stickers: { name: 'Sticker Pack', price: 12 },
}

const store = createCartStore(catalog)

test('sanitize keeps only valid items and produces numeric quantities', () => {
  const result = store.sanitize([
    { key: 'mug|white|', product: 'mug', color: 'white', size: null, qty: 2 },
    { key: 'mug|bad|', product: 'mug', color: 'white', size: null, qty: NaN },
    { key: 'hoodie|black|M', product: 'hoodie', color: 'black', size: 'M', qty: -3 },
    { key: 'ghost|x|', product: 'ghost', color: 'x', size: null, qty: 1 },
    { key: 'stickers|pack|', product: 'stickers', color: '', size: null, qty: 1 },
    { product: 'mug', color: 'white', qty: 1 },
    { key: 'hoodie|navy|L', product: 'hoodie', color: 'navy', size: 'L', qty: 3.9 },
  ])
  assert.deepEqual(result, [
    { key: 'mug|white|', product: 'mug', color: 'white', size: null, qty: 2 },
    { key: 'hoodie|navy|L', product: 'hoodie', color: 'navy', size: 'L', qty: 3 },
  ])
})

test('load ignores old unversioned payloads and malformed JSON', () => {
  const memory = new Map()
  const storage = {
    getItem: (k) => memory.get(k) ?? null,
    setItem: (k, v) => memory.set(k, v),
  }
  memory.set('demo-store-cart', JSON.stringify([{ key: 'mug|white|', product: 'mug', color: 'white', qty: 5 }]))
  assert.deepEqual(store.load(storage), [])

  memory.set(STORAGE_KEY, 'not json')
  assert.deepEqual(store.load(storage), [])

  memory.set(STORAGE_KEY, JSON.stringify({ not: 'an array' }))
  assert.deepEqual(store.load(storage), [])
})

test('adds from different features accumulate in one cart with correct totals', () => {
  let items = []
  items = store.reducer(items, { type: 'add', product: 'stickers', color: 'pack' })
  items = store.reducer(items, { type: 'add', product: 'mug', color: 'white' })
  items = store.reducer(items, { type: 'add', product: 'hoodie', color: 'black', size: 'M' })
  items = store.reducer(items, { type: 'add', product: 'mug', color: 'white' })

  assert.equal(items.length, 3)
  assert.deepEqual(store.totals(items), { count: 4, total: 60 + 40 + 12 })
  assert.deepEqual(store.totals(store.sanitize(JSON.parse(JSON.stringify(items)))), { count: 4, total: 112 })
})

test('unknown products cannot be added or poison totals', () => {
  let items = store.reducer([], { type: 'add', product: 'ghost', color: 'x' })
  assert.deepEqual(items, [])
  assert.deepEqual(store.totals([{ key: 'ghost|x|', product: 'ghost', color: 'x', size: null, qty: 9 }]), {
    count: 9,
    total: 0,
  })
})

test('storage key is versioned', () => {
  assert.equal(STORAGE_KEY, 'demo-store-cart:v2')
})
