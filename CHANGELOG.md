# Changelog

All notable changes to `merch-designer-components` are documented in this file.

## [1.0.0] - 2026-12-02

### Added
- **Library packaging (`dist/`)**: Configured Vite library mode to emit ESM (`.js`), CJS (`.cjs`), and bundled stylesheet (`dist/styles.css`), with `package.json` `exports` for the root entry, `./styles.css`, and per-component subpath entries so existing deep imports continue to work. Moved `react` and `react-dom` (`^19.0.0`) to `peerDependencies`, added `"files": ["dist"]`, and set package version to `1.0.0`.
- **Root `CartProvider` export**: Exported a composed `CartProvider` from the package root (`index.js`) alongside `Hero`, `Stickers`, `Mug`, and `Hoodie` so consumers can wrap all cart-enabled components with a single root import.
- **TypeScript declarations**: Added hand-written type declarations (`dist/index.d.ts` and per-component/cart `.d.ts` files) covering `Hero`, `Stickers`, `Mug`, `Hoodie`, `HeroProps`, and `CartProvider`.
- **Documentation & showcase site (`docs/`)**: Added a standalone Vite + React 19 documentation app featuring an overview page with install and root-import instructions, plus dedicated interactive pages for `Hero`, `Stickers`, `Mug`, and `Hoodie` with live demos, props tables, copyable code blocks, and requirement notes (`npm run docs:dev`, `npm run docs:build`).
- **Release automation & licensing**: Added MIT `LICENSE` and `.github/workflows/release.yml` to build the library, build the docs, pack the tarball, and publish a GitHub Release on `v*` tag pushes.
