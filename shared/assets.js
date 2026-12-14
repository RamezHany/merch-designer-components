// Canonical asset resolver for both the published library and the docs site.
//
// The real artwork lives in docs/assets/ (the top-level assets/ folder only
// holds the README banner). The library build is rooted at the repository, so
// the docs glob is required there; the plain /assets glob is required by the
// docs build, whose Vite root is docs/. Declaring both keeps one source of
// truth for every build.
//
// Vite inlines assets as data URLs in library mode, so the maps below are
// populated with all artwork at build time. Consumers get resolvable URLs
// (and raw SVG strings) with no configuration and no build-time glob of their
// own.

const urls = {
  ...import.meta.glob('/assets/**/*.{webp,mp4,svg}', { eager: true, query: '?url', import: 'default' }),
  ...import.meta.glob('/docs/assets/**/*.{webp,mp4,svg}', { eager: true, query: '?url', import: 'default' }),
}

const raws = {
  ...import.meta.glob('/assets/{brand,print}/*.svg', { eager: true, query: '?raw', import: 'default' }),
  ...import.meta.glob('/docs/assets/{brand,print}/*.svg', { eager: true, query: '?raw', import: 'default' }),
}

export function asset(path) {
  const url = urls['/assets/' + path] || urls['/docs/assets/' + path]
  if (!url) console.warn('Missing asset:', path)
  return url
}

export function rawSvg(path) {
  return raws['/assets/' + path] || raws['/docs/assets/' + path] || ''
}

// Inline SVG markup with the root <svg> given a class, so CSS can size and colour it.
export function svgMarkup(path, className = '') {
  return rawSvg(path).replace('<svg ', `<svg class="${className}" `)
}
