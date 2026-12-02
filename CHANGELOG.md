# Changelog

All notable changes to `merch-designer-components` are documented in this file.

## [1.0.1] - 2026-12-02

### Changed
- **Neutral English demo content**: Replaced storefront-specific branding and non-English UI copy across all components, demo data, cart storage keys, stylesheets, READMEs, and showcase assets with generic English demo content (`Demo Store`, Classic Tee, Ceramic Mug, Everyday Hoodie).
- **Documentation showcase restyle (`docs/`)**: Restyled the documentation chrome to the `RH` dark navy brand identity (`#02122E` base, `#03245C` panels, `#0B3370` raised, `#060607` nav/code blocks, `#0049FF` accent, Raleway/Inter/JetBrains Mono) with neutral light stages for live component demos.
- **Docs Pages workflow**: Restored `.github/workflows/pages.yml` so the showcase deploys to GitHub Pages from `main`.
- **Verification**: Verified the built `docs/` showcase interactively in a headless browser across all views and verified `dist/index.d.ts` in an external TypeScript consumer app with `tsc --noEmit`.

## [1.0.0] - 2026-12-02

### Added
- **Library packaging (`dist/`)**: Configured Vite library mode to emit ESM (`.js`), CJS (`.cjs`), and bundled stylesheet (`dist/styles.css`), with `package.json` `exports` for the root entry, `./styles.css`, and per-component subpath entries so existing deep imports continue to work. Moved `react` and `react-dom` (`^19.0.0`) to `peerDependencies`, added `"files": ["dist"]`, and set package version to `1.0.0`.
- **Root `CartProvider` export**: Exported a composed `CartProvider` from the package root (`index.js`) alongside `Hero`, `Stickers`, `Mug`, and `Hoodie` so consumers can wrap all cart-enabled components with a single root import.
- **TypeScript declarations**: Added hand-written type declarations (`dist/index.d.ts` and per-component/cart `.d.ts` files) covering `Hero`, `Stickers`, `Mug`, `Hoodie`, `HeroProps`, and `CartProvider`.
- **Documentation & showcase site (`docs/`)**: Added a standalone Vite + React 19 documentation app featuring an overview page with install and root-import instructions, plus dedicated interactive pages for `Hero`, `Stickers`, `Mug`, and `Hoodie` with live demos, props tables, copyable code blocks, and requirement notes (`npm run docs:dev`, `npm run docs:build`).
- **Release automation & licensing**: Added MIT `LICENSE` and `.github/workflows/release.yml` to build the library, build the docs, pack the tarball, and publish a GitHub Release on `v*` tag pushes.
