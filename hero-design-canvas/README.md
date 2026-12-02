# Hero design canvas

Interactive hero: floating layers, pointer parallax, drag-and-throw with springs, smart guides, and an inspector.

## What it does

- Layers float on a spring system, follow the pointer with parallax, and react to scroll.
- Layers can be grabbed and thrown (with damping), and snap to selection.
- Smart alignment guides appear when a dragged layer lines up with the stage center or another layer.
- An inspector readout shows the selected layer's position, size, and rotation.
- A wandering peer cursor selects and nudges layers.
- Intro animation reveals the headline and layers once the loader has finished.

## Files

| File | Role |
|---|---|
| `components/Hero.jsx` | The canvas engine + intro animation + markup. |
| `components/go.js` | `go(e, id)` helper extracted from `Header.jsx` for self-containment. |
| `lib/assets.js` | Resolves layer artwork. |
| `lib/scroll.js` | `gsap`, `ScrollTrigger`, `reducedMotion`, `scrollToId`. |
| `styles.css` | Full design-system CSS. |

## Required npm packages

- `react`, `react-dom`
- `gsap`, `lenis`

## Environment variables

None.

## Entry points / props

- `Hero({ ready })` — `ready` gates the intro animation (pass `true` when your preloader is done).

## Wiring

1. Copy this folder into your React + Vite project.
2. Install `react`, `react-dom`, `gsap`, `lenis`.
3. Provide a top-level `/assets` folder with `cutouts/*` and `print/*` artwork (or adapt `lib/assets.js`).
4. Provide a `CartProvider`? No — this feature has no cart dependency.
5. Import `styles.css`.
6. Render `<Hero ready={true} />` inside a page that also has target section ids.

## Notes

- Bespoke to the merch artwork and `LAYERS` constants at the top of `Hero.jsx`; edit those to change the layers.
- The `go` helper is the only extraction adjustment (originally from `Header.jsx`).
- UI copy is English demo content; see `Hero.jsx`.
