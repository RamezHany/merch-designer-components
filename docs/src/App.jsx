import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Hero, Stickers, Hoodie, CartProvider } from './components.js'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  COMPONENTS,
  COMPONENT_LIST,
  INSTALL_GIT,
  INSTALL_TARBALL,
  REPOSITORY_URL,
  ROOT_EXAMPLE,
  VERSION,
  VERSION_TAG,
} from './data/components.js'
import { COMPARISON, FAQ } from './content.js'

const ROUTES = ['overview', 'hero', 'stickers', 'mug', 'hoodie']
const SITE_TITLE = 'merch-designer-components — React 19 merch designer components'

// The Mug pulls in Three.js; keep it out of the initial docs bundle.
const Mug = lazy(() => import('./lazy/LazyMug.jsx'))

function readRoute() {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase()
  return ROUTES.includes(hash) ? hash : 'overview'
}

function CopyBlock({ label, code }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      clearTimeout(timer.current)
      setCopied(true)
      timer.current = setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="docs-code-card">
      <div className="docs-code-card__head">
        <span>{label}</span>
        <button type="button" className="docs-copy-btn" onClick={copy}>
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  )
}

function LiveShowcase({ doc }) {
  return (
    <div className="docs-stage-wrap">
      <div className="docs-stage-bar">
        <span className="docs-stage-bar__label">
          <i className="docs-stage-bar__dot" aria-hidden="true" />
          Live Component Stage
        </span>
        <span>{doc.folder}</span>
      </div>
      <div className="docs-stage">
        {doc.id === 'hero' && (
          <>
            <Hero ready={true} />
            <section id="drop" className="docs-cta-target">
              <h2>Explore the collection</h2>
              <p>
                Hero, Stickers, Mug and Hoodie each have their own live stage. Use the tabs above
                to try the sticker board, the 3D mug and the 360° viewer.
              </p>
            </section>
            <section id="about" className="docs-cta-target">
              <h2>About this demo store</h2>
              <p>
                This is a MIT-licensed React 19 component library extracted from a production
                merch storefront. All artwork is bundled, and one shared cart serves the
                cart-enabled components.
              </p>
            </section>
          </>
        )}
        {doc.id === 'stickers' && (
          <CartProvider>
            <Stickers />
          </CartProvider>
        )}
        {doc.id === 'mug' && (
          <CartProvider>
            <Suspense fallback={<div className="docs-loading">Loading the 3D Mug demo…</div>}>
              <Mug />
            </Suspense>
          </CartProvider>
        )}
        {doc.id === 'hoodie' && (
          <CartProvider>
            <Hoodie />
          </CartProvider>
        )}
      </div>
    </div>
  )
}

function ComponentPage({ doc }) {
  return (
    <div className="docs-main">
      <div className="docs-component-bar">
        <div>
          <span className="docs-kicker">{doc.folder}</span>
          <h1 className="docs-title" tabIndex={-1}>{doc.name}</h1>
          <p className="docs-subtitle">{doc.summary}</p>
        </div>
        <div className="docs-badges">
          <span className="docs-pill">{doc.folder}</span>
          <span className={`docs-pill${doc.needsCart ? ' docs-pill--accent' : ''}`}>
            {doc.needsCart ? 'Requires CartProvider' : 'No CartProvider required'}
          </span>
        </div>
      </div>

      <LiveShowcase key={doc.id} doc={doc} />

      <div className="docs-container">
        <section className="docs-section">
          <h2>Props</h2>
          {doc.props.length > 0 ? (
            <div className="docs-table-wrap">
              <table className="docs-table">
                <thead>
                  <tr>
                    <th>Prop</th>
                    <th>Type</th>
                    <th>Required</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {doc.props.map((prop) => (
                    <tr key={prop.name}>
                      <td><code>{prop.name}</code></td>
                      <td><code>{prop.type}</code></td>
                      <td>{prop.required}</td>
                      <td>{prop.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="docs-empty-props">
              Props: <strong>none</strong>. This component reads its product configuration internally.
            </div>
          )}
        </section>

        <section className="docs-section">
          <h2>Usage</h2>
          <CopyBlock label={`${doc.name}.jsx`} code={doc.code} />
        </section>

        <section className="docs-section">
          <h2>Requirements &amp; Notes</h2>
          <ul className="docs-notes">
            {doc.requirements.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

function OverviewPage({ onSelect }) {
  return (
    <div className="docs-main">
      <div className="docs-container">
        <header className="docs-hero-header">
          <span className="docs-kicker">RH · React 19 Component Library</span>
          <h1 className="docs-title" tabIndex={-1}>merch-designer-components</h1>
          <p className="docs-subtitle">
            merch-designer-components is a reusable React 19 component library with four interactive
            merch designer components — Hero, Stickers, Mug, and Hoodie — for React 19 developers
            building merch and storefront UIs. It is MIT licensed, bundles all artwork, shares one
            cart, and has a live demo on GitHub Pages.
          </p>
        </header>

        <section className="docs-section">
          <h2>Install</h2>
          <CopyBlock label="Release tarball (recommended)" code={INSTALL_TARBALL} />
          <CopyBlock label="Git tag URL" code={INSTALL_GIT} />
        </section>

        <section className="docs-section">
          <h2>Root Import Example</h2>
          <CopyBlock label="App.jsx" code={ROOT_EXAMPLE} />
        </section>

        <section className="docs-section">
          <h2>Components</h2>
          <div className="docs-grid">
            {COMPONENT_LIST.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="docs-card"
                onClick={() => onSelect(item.id)}
              >
                <div>
                  <div className="docs-card__top">
                    <span className="docs-card__index">0{idx + 1}</span>
                    <span className="docs-card__folder">{item.folder}</span>
                  </div>
                  <h3 className="docs-card__name">{item.name}</h3>
                  <p className="docs-card__desc">{item.summary}</p>
                </div>
                <span className="docs-card__cta">Open live demo &rarr;</span>
              </button>
            ))}
          </div>
        </section>

        <section className="docs-section">
          <h2>Frequently asked questions</h2>
          {FAQ.map((item) => (
            <div className="docs-faq" key={item.q}>
              <h3>{item.q}</h3>
              <p>{item.a}</p>
            </div>
          ))}
        </section>

        <section className="docs-section">
          <h2>Why choose this over alternatives?</h2>
          <div className="docs-table-wrap">
            <table className="docs-table">
              <thead>
                <tr><th>Alternative</th><th>What it offers</th><th>Tradeoff</th></tr>
              </thead>
              <tbody>
                {COMPARISON.map((row) => (
                  <tr key={row.alternative}>
                    <td>{row.alternative}</td>
                    <td>{row.offers}</td>
                    <td>{row.tradeoff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState(readRoute)

  useEffect(() => {
    const onHash = () => setRoute(readRoute())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    document.title = route === 'overview' ? SITE_TITLE : `${COMPONENTS[route].name} — merch-designer-components`
    window.scrollTo(0, 0)
    const id = requestAnimationFrame(() => {
      document.querySelector('.docs-main h1')?.focus({ preventScroll: true })
      ScrollTrigger.refresh()
    })
    return () => cancelAnimationFrame(id)
  }, [route])

  const navigate = (next) => {
    window.location.hash = next === 'overview' ? '' : next
    setRoute(next)
  }

  return (
    <div className="docs-shell">
      <div className="docs-sr-only" aria-live="polite">
        {route === 'overview' ? 'Overview' : COMPONENTS[route].name} page loaded
      </div>
      <nav className="docs-nav" aria-label="Component documentation">
        <div className="docs-nav__inner">
          <button
            type="button"
            className="docs-brand"
            onClick={() => navigate('overview')}
          >
            <span className="docs-monogram" aria-hidden="true">RH</span>
            <span>merch-designer-components</span>
            <span className="docs-version">{VERSION_TAG}</span>
          </button>

          <div className="docs-links">
            <button
              type="button"
              className={`docs-link${route === 'overview' ? ' is-active' : ''}`}
              aria-current={route === 'overview' ? 'page' : undefined}
              onClick={() => navigate('overview')}
            >
              Overview
            </button>
            {COMPONENT_LIST.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`docs-link${route === item.id ? ' is-active' : ''}`}
                aria-current={route === item.id ? 'page' : undefined}
                onClick={() => navigate(item.id)}
              >
                {item.name}
              </button>
            ))}
            <a
              className="docs-action"
              href="https://github.com/RamezHany/merch-designer-components"
              target="_blank"
              rel="noreferrer"
            >
              Star on GitHub
            </a>
            <a
              className="docs-action docs-action--sponsor"
              href="https://github.com/sponsors/RamezHany"
              target="_blank"
              rel="noreferrer"
            >
              Sponsor
            </a>
          </div>
        </div>
      </nav>

      {route === 'overview' ? (
        <OverviewPage onSelect={navigate} />
      ) : (
        <ComponentPage doc={COMPONENTS[route]} />
      )}

      <footer className="docs-footer">
        <div className="docs-footer__inner">
          <span>
            RH · <a href="https://ramez-hany.com">Ramez Hany</a> · merch-designer-components {VERSION_TAG} ·{' '}
            <a href="https://github.com/RamezHany">GitHub</a> ·{' '}
            <a href="https://www.linkedin.com/in/rramez-hany">LinkedIn</a>
          </span>
          <a
            href={`${REPOSITORY_URL}/releases/tag/${VERSION_TAG}`}
            target="_blank"
            rel="noreferrer"
          >
            GitHub Release {VERSION_TAG}
          </a>
        </div>
      </footer>
    </div>
  )
}
