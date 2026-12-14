import { useRef, useState } from 'react'
import { useCart } from '../lib/cart.jsx'
import { CURRENCY } from '../lib/data.js'

// ARIA radiogroup pattern: one tab stop, arrow keys move focus and selection.
function useRoving(values, value, onChange) {
  const refs = useRef([])
  const selected = Math.max(0, values.indexOf(value))
  const onKeyDown = (e, i) => {
    let next
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % values.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + values.length) % values.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = values.length - 1
    if (next === undefined) return
    e.preventDefault()
    onChange(values[next])
    refs.current[next]?.focus()
  }
  return (i) => ({
    ref: (el) => (refs.current[i] = el),
    tabIndex: i === selected ? 0 : -1,
    onKeyDown: (e) => onKeyDown(e, i),
  })
}

export function Swatches({ colors, value, onChange }) {
  const roving = useRoving(colors.map((c) => c.id), value, onChange)
  return (
    <div className="swatches" role="radiogroup" aria-label="Color">
      {colors.map((c, i) => (
        <button
          key={c.id}
          {...roving(i)}
          role="radio"
          aria-checked={c.id === value}
          aria-label={c.name}
          title={c.name}
          className={`swatch${c.id === value ? ' is-on' : ''}`}
          style={{ background: c.hex }}
          onClick={() => onChange(c.id)}
          data-cursor={c.name}
        />
      ))}
    </div>
  )
}

// Price, colour, size and add-to-cart for one product.
export default function Buy({ product, color, onColor, note }) {
  const { add } = useCart()
  const [size, setSize] = useState(product.sizes ? 'L' : null)
  const sizes = product.sizes || []
  const roving = useRoving(sizes, size, setSize)
  const picked = product.colors.find((c) => c.id === color)

  return (
    <div className="buy" data-reveal>
      <div className="buy__row">
        <span className="buy__name">{product.name}</span>
        <span className="buy__price">{product.price} {CURRENCY}</span>
      </div>
      {product.colors.length > 1 && (
        <div className="buy__row">
          <span className="buy__label">Color</span>
          <Swatches colors={product.colors} value={color} onChange={onColor} />
          <span className="buy__picked">{picked?.name}</span>
        </div>
      )}
      {product.sizes && (
        <div className="buy__row">
          <span className="buy__label">Size</span>
          <div className="sizes" role="radiogroup" aria-label="Size">
            {sizes.map((s, i) => (
              <button
                key={s}
                {...roving(i)}
                role="radio"
                aria-checked={s === size}
                className={`size${s === size ? ' is-on' : ''}`}
                onClick={() => setSize(s)}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}
      <div className="buy__go">
        <button className="btn btn--wide" onClick={() => add(product.id, color, size)} data-cursor="Add">
          Add to cart <span aria-hidden="true">+</span>
        </button>
        {note && <p className="buy__small">{note}</p>}
      </div>
    </div>
  )
}
