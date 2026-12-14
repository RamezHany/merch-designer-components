import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { FAQ } from './src/content.js'

const SITE = 'https://ramezhany.github.io/merch-designer-components/'

// One static HTML entry per documented view. Hash routing keeps the SPA simple,
// while these files give crawlers readable text and their own title/H1/metadata.
const ROUTES = [
  {
    id: 'hero',
    file: 'hero.html',
    title: 'Hero design canvas — merch-designer-components',
    description: 'Floating product layers with pointer parallax, drag-and-throw springs, smart guides and an inspector. A React 19 component from merch-designer-components.',
    h1: 'Hero design canvas',
    body: '<p>Hero is a React 19 design canvas with floating product layers that follow the pointer with parallax, react to scroll, and can be grabbed and thrown with spring physics. Drag a layer to see smart alignment guides and a live inspector.</p>',
  },
  {
    id: 'stickers',
    file: 'stickers.html',
    title: 'Drag-and-drop configurator — merch-designer-components',
    description: 'Drag stickers onto a laptop lid with undo, reset and keyboard shortcuts. A React 19 component from merch-designer-components.',
    h1: 'Drag-and-drop configurator',
    body: '<p>Stickers is a React 19 configurator that places vinyl stickers on a laptop lid, with responsive layouts, undo and reset shortcuts, an on-lid counter and an add-to-cart action. It needs the shared CartProvider ancestor.</p>',
  },
  {
    id: 'mug',
    file: 'mug.html',
    title: '3D product viewer — merch-designer-components',
    description: 'A scroll-driven, draggable Three.js mug with a color-configurable wrap texture and a static photo fallback. A React 19 component from merch-designer-components.',
    h1: '3D product viewer',
    body: '<p>Mug is a scroll-driven Three.js viewer: the printed context-window bar fills as the page scrolls, the mug turns to reveal its logo, and dragging rotates it. When WebGL is unavailable it falls back to a product photo. It needs the shared CartProvider ancestor.</p>',
  },
  {
    id: 'hoodie',
    file: 'hoodie.html',
    title: '360-degree product viewer — merch-designer-components',
    description: 'A 360-degree turn-around video, color crossfade and a draggable selection playground. A React 19 component from merch-designer-components.',
    h1: '360-degree product viewer',
    body: '<p>Hoodie is a React 19 product media block with a 360-degree turn-around video, color swatches that crossfade still images, and an interactive selection playground. It needs the shared CartProvider ancestor.</p>',
  },
]

function replaceOnce(html, pattern, value) {
  if (!pattern.test(html)) throw new Error(`Prerender template missing pattern: ${pattern}`)
  return html.replace(pattern, value)
}

function validateJsonLd(html, file) {
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
  if (!blocks.length) throw new Error(`${file} has no JSON-LD block`)
  for (const block of blocks) JSON.parse(block[1])

  const data = JSON.parse(blocks[0][1])
  const graph = data['@graph'] ?? []
  const faq = graph.find((node) => node['@type'] === 'FAQPage')
  if (!faq || faq.mainEntity.length !== FAQ.length) {
    throw new Error(`${file}: FAQPage JSON-LD does not match the visible FAQ count`)
  }
  FAQ.forEach((entry, i) => {
    const q = faq.mainEntity[i]
    if (q.name !== entry.q || q.acceptedAnswer?.text !== entry.a) {
      throw new Error(`${file}: FAQPage entry ${i + 1} differs from visible FAQ text`)
    }
  })
  const person = graph.find((node) => node['@type'] === 'Person')
  if (!person?.sameAs?.length || person.name !== 'Ramez Hany') {
    throw new Error(`${file}: Person JSON-LD is missing or incomplete`)
  }
}

export function prerenderRoutes() {
  return {
    name: 'docs-prerender-routes',
    apply: 'build',
    closeBundle() {
      const dist = resolve(process.cwd(), 'dist')
      const template = readFileSync(resolve(dist, 'index.html'), 'utf8')
      for (const route of ROUTES) {
        const url = SITE + route.file
        let html = template
        html = replaceOnce(html, /<title>[\s\S]*?<\/title>/, `<title>${route.title}</title>`)
        html = replaceOnce(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${route.description}" />`)
        html = replaceOnce(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${url}" />`)
        html = replaceOnce(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${route.title}" />`)
        html = replaceOnce(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${route.description}" />`)
        html = replaceOnce(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${url}" />`)
        html = replaceOnce(html, /<meta name="twitter:title" content="[^"]*"/, `<meta name="twitter:title" content="${route.title}" />`)

        const staticMain = `<main><h1>${route.h1}</h1>${route.body}<p><a href="${SITE}">All documentation and live demos</a></p></main>`
        html = replaceOnce(
          html,
          /<div id="root">[\s\S]*?<\/div>/,
          `<div id="root">${staticMain}</div>\n    <script>if (!location.hash) history.replaceState(null, '', '#${route.id}')</script>`,
        )
        validateJsonLd(html, route.file)
        writeFileSync(resolve(dist, route.file), html)
      }
      validateJsonLd(template, 'index.html')
      console.log(`Prerendered ${ROUTES.length} route HTML files with valid JSON-LD`)
    },
  }
}
