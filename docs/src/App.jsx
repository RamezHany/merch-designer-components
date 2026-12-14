import { useEffect, useState } from 'react'
import {
  Hero,
  Stickers,
  Mug,
  Hoodie,
  CartProvider,
} from 'merch-designer-components'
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

const ROUTES = ['overview', 'hero', 'stickers', 'mug', 'hoodie']

function readRoute() {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase()
  return ROUTES.includes(hash) ? hash : 'overview'
}

function CopyBlock({ label, code }) {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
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
            <div id="drop" />
            <div id="about" />
          </>
        )}
        {doc.id === 'stickers' && (
          <CartProvider>
            <Stickers />
          </CartProvider>
        )}
        {doc.id === 'mug' && (
          <CartProvider>
            <Mug />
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
          <h1 className="docs-title">{doc.name}</h1>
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
          <h1 className="docs-title">merch-designer-components</h1>
          <p className="docs-subtitle">
            Four interactive React merch designer components — Hero, Stickers, Mug, and Hoodie —
            extracted from a production merch storefront with a unified root CartProvider and bundled stylesheet.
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
    window.scrollTo(0, 0)
    const id = requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => cancelAnimationFrame(id)
  }, [route])

  const navigate = (next) => {
    window.location.hash = next === 'overview' ? '' : next
    setRoute(next)
  }

  return (
    <div className="docs-shell">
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
              onClick={() => navigate('overview')}
            >
              Overview
            </button>
            {COMPONENT_LIST.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`docs-link${route === item.id ? ' is-active' : ''}`}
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
          <span>RH · Ramez Hany · merch-designer-components {VERSION_TAG}</span>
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
