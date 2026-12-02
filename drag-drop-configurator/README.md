# Drag-and-drop configurator

Drag stickers onto a laptop lid with undo/reset, keyboard shortcuts, and an on-lid counter.

## What it does

- Drag-and-drop placement with responsive layouts (wide vs. tall).
- Undo (`⌘Z`), reset (`Esc`), and buy (`Enter`) via real keys while the section is in view.
- A counter shows how many stickers are on the lid.
- The buy action adds the pack to the cart.

## Files

| File | Role |
|---|---|
| `components/Stickers.jsx` | The configurator. |
| `lib/assets.js` | Resolves sticker SVGs. |
| `lib/cart.jsx` | Add-to-cart for the sticker pack. |
| `lib/data.js` | `products.stickers`, `stickers`, `CURRENCY`. |
| `styles.css` | Full design-system CSS. |

## Required npm packages

- `react`, `react-dom`

## Environment variables

None.

## Entry points / props

- `Stickers` — no props (reads `stickers` and `products.stickers` from `lib/data.js`).

## Wiring

1. Copy this folder into your React + Vite project.
2. Install `react` and `react-dom`.
3. Provide a top-level `/assets` folder with `print/sticker-*.svg` (or adapt `lib/assets.js`).
4. Provide `lib/data.js` with `stickers` and `products.stickers`, and a `CartProvider` ancestor.
5. Import `styles.css`.
6. Render `<Stickers />`.

## Notes

- The layout constants (`LAYOUTS`, `TILT`) are bespoke to six stickers; the drag + undo + keyboard pattern is the reusable part.
- UI copy is English demo content; see `lib/data.js` and `Stickers.jsx`.
