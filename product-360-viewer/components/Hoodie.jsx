import { useEffect, useRef, useState } from 'react'
import { asset, hasAsset } from '../lib/assets.js'
import { products } from '../lib/data.js'
import { gsap, reducedMotion } from '../lib/scroll.js'
import BrandMark from './BrandMark.jsx'
import Buy from './Buy.jsx'

const p = products.hoodie
const INK = { accent: '#2E7CFF', black: '#111111' }
const HAS_TURN_VIDEO = hasAsset('video/hoodie-turn.mp4')

// The joke, made touchable: drag a handle and the size label updates, then it springs back.
function SelectionDemo({ color }) {
  const [scale, setScale] = useState(1)
  const board = useRef(null)
  const drag = useRef(null)
  const tween = useRef(null)

  const dist = (e) => {
    const r = board.current.getBoundingClientRect()
    return Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2))
  }
  const down = (e) => {
    tween.current?.kill()
    e.currentTarget.setPointerCapture(e.pointerId)
    // Avoid a divide-by-zero when the pointer starts at the board centre.
    drag.current = { start: Math.max(1, dist(e)), scale }
  }
  const move = (e) => {
    if (!drag.current) return
    setScale(gsap.utils.clamp(0.55, 1.75, (drag.current.scale * dist(e)) / drag.current.start))
  }
  const up = () => {
    if (!drag.current) return
    drag.current = null
    if (reducedMotion()) {
      setScale(1)
      return
    }
    const from = { v: scale }
    tween.current = gsap.to(from, { v: 1, duration: 1, ease: 'elastic.out(1, 0.45)', onUpdate: () => setScale(from.v) })
  }
  const keyResize = (e) => {
    const step = e.shiftKey ? 0.02 : 0.1
    const clamp = (v) => gsap.utils.clamp(0.55, 1.75, v)
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      tween.current?.kill()
      setScale((s) => clamp(s + step))
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      tween.current?.kill()
      setScale((s) => clamp(s - step))
    } else if (e.key === 'Home' || e.key === 'Enter') {
      e.preventDefault()
      tween.current?.kill()
      setScale(1)
    }
  }
  useEffect(() => () => tween.current?.kill(), [])

  const n = Math.round(120 * scale)
  return (
    <div className="seldemo" data-reveal>
      <div className="seldemo__board" ref={board} style={{ background: color.hex, color: INK[color.ink] }}>
        <div className="seldemo__box" style={{ width: `${52 * scale}%`, '--blue': color.id === 'navy' ? '#4DB5FF' : undefined }}>
          <BrandMark />
          {[0, 1, 2, 3].map((i) => (
            <i
              key={i}
              onPointerDown={down}
              onPointerMove={move}
              onPointerUp={up}
              onPointerCancel={up}
              onKeyDown={keyResize}
              role="slider"
              tabIndex={0}
              aria-label="Resize selection"
              aria-valuemin={55}
              aria-valuemax={175}
              aria-valuenow={Math.round(scale * 100)}
              data-cursor="Drag"
            />
          ))}
          <span className="mono">NW · {n} × {n}</span>
        </div>
      </div>
      <p>
        <b>Try it yourself:</b> Drag any of the four corner handles. The size badge updates live and springs back to
        <span className="ltr">&nbsp;120 × 120&nbsp;</span>
        on release.
      </p>
    </div>
  )
}

export default function Hoodie() {
  const [color, setColor] = useState('black')
  const [turning, setTurning] = useState(false)
  const video = useRef(null)
  const picked = p.colors.find((c) => c.id === color)

  // The selected color is never overridden by the 360 preview (or its fallback),
  // so the cart always receives the color the user chose.
  const turn = () => {
    setTurning(true)
    if (!HAS_TURN_VIDEO) return
    const v = video.current
    v.currentTime = 0
    v.play().catch(() => setTurning(false))
  }
  const pick = (id) => {
    setTurning(false)
    video.current?.pause()
    setColor(id)
  }

  return (
    <section className="section" id="hoodie" data-file={p.file}>
      <div className="product">
        <div className="product__media" data-reveal>
          <div className="media">
            <span className="media__tag">hoodie-{color}.webp</span>
            {p.colors.map((c) => (
              <img
                key={c.id}
                src={asset(p.image(c.id))}
                alt={`Everyday Hoodie in ${c.name}`}
                width="800"
                height="1000"
                className={c.id === color && (!turning || !HAS_TURN_VIDEO) ? 'is-on' : ''}
                loading="lazy"
              />
            ))}
            {HAS_TURN_VIDEO && (
              <video
                ref={video}
                src={asset('video/hoodie-turn.mp4')}
                poster={asset('video/hoodie-turn-poster.webp')}
                muted
                playsInline
                preload="none"
                className={turning ? 'is-on' : ''}
                onEnded={() => setTurning(false)}
              />
            )}
            {turning && !HAS_TURN_VIDEO && (
              <p className="media__unavailable" role="status">
                360° video unavailable — showing the selected color.
              </p>
            )}
            <button
              className="media__btn"
              onClick={turn}
              aria-label={HAS_TURN_VIDEO ? 'Play the 360 degree full turn' : '360 degree video unavailable'}
              data-cursor="Spin"
            >
              <span className="mono">360°</span> Full turn
            </button>
          </div>
        </div>

        <div>
          <div data-reveal>
            <span className="eyebrow">01 · {p.file}</span>
            <h2 className="h2">Selected on canvas, printed on cotton.</h2>
            <p className="lead">
              The chest graphic keeps its vector bounding box: crisp blue outline, four resize handles, and live dimensions underneath.
            </p>
          </div>
          <SelectionDemo color={picked} />
          <Buy product={p} color={color} onColor={pick} note="Accent-blue mark on dark colors, black mark on light colors for high contrast." />
        </div>
      </div>
    </section>
  )
}
