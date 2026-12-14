# Hero design canvas

Interactive hero: floating layers, pointer parallax, drag-and-throw with springs, smart guides, and an inspector.

## What it does

- Layers float on a spring system, follow the pointer with parallax, and react to scroll.
- Layers can be grabbed and thrown (with damping), and snap to selection.
- Smart alignment guides appear when a dragged layer lines up with the stage center or another layer.
- An inspector readout shows the selected layer's position, size, and rotation.
- A wandering peer cursor selects and nudges layers.
- Intro animation reveals the headline and layers once the loader has finished.

## Install and usage

Install the package as described in the [root README](../README.md#install), then import the named
export and the bundled stylesheet:

```jsx
import { Hero } from 'merch-designer-components'
import 'merch-designer-components/styles.css'

<Hero ready={true} />
```

`react` and `react-dom` are peer dependencies; `gsap` and `lenis` are installed with the package.
All layer artwork is bundled into `dist`, so you do not need to supply an `assets/` folder. `Hero`
has no cart dependency.

Props:

| Prop | Type | Required | Description |
|---|---|---|---|
| `ready` | `boolean` | No | Gates the intro animation. Pass `true` once your preloader has finished. |

## Source files

| File | Role |
|---|---|
| `components/Hero.jsx` | The canvas engine, intro animation and markup. |
| `components/go.js` | `go(e, id)` helper for self-contained CTA navigation. |
| `lib/assets.js` | Thin adapter for the canonical resolver in `shared/assets.js`. |
| `lib/scroll.js` | `gsap`, `ScrollTrigger`, `reducedMotion`, `scrollToId`. |
| `styles.css` | Design-system CSS (published as `merch-designer-components/styles.css`). |

## Advanced: source extraction

Copying this folder out of the repository is possible but not the supported path. The adapters
resolve shared modules from `shared/` and rely on the repository Vite config; the artwork lives in
`docs/assets/` and is inlined into `dist` at build time. See the root README "Assets" section for
the bundled asset list and limits.

## Notes

- The `LAYERS` constants at the top of `Hero.jsx` are bespoke to the merch artwork; edit them to
  change the layers.
- UI copy is English demo content; see `Hero.jsx`.
