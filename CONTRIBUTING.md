# Contributing

Thanks for helping improve `merch-designer-components`. This guide covers local setup, the checks
CI runs, and how to propose a change.

## Prerequisites

- Node.js `>=20.19.0` (see `.nvmrc` and the `engines` field in `package.json`)
- npm 10

## Local setup

```bash
git clone https://github.com/RamezHany/merch-designer-components.git
cd merch-designer-components
npm ci
npm ci --prefix docs
```

## Before opening a pull request

Run the same checks as `.github/workflows/ci.yml`:

```bash
npm test
npm run build
npm run typecheck
npm run pack:check
npm run docs:build
```

- `npm test` covers cart state validation and cross-feature adds.
- `npm run typecheck` compiles a small consumer fixture against the published declarations.
- `npm run pack:check` verifies that every declared export target and sourcemap is packed.
- `npm run docs:build` also validates the prerendered HTML and JSON-LD.

For a local preview of the docs site, run `npm run docs:dev`. The showcase aliases the library to
the source files, so component changes appear without rebuilding `dist/`.

## Pull requests

- Use one branch and one focused PR per issue, and reference the issue in the PR body (`Closes #N`).
- Keep changes small and consistent with the surrounding plain-JSX style (2-space indentation, no
  semicolons in source).
- Do not create tags, releases, or npm publishes in a PR; those are release-flow actions.
- Do not change repository settings, secrets, or branch protection. If a task requires owner-only
  settings, say exactly what is needed and label the issue `needs: owner`.
- CI must be green before merge.

## Reporting bugs and vulnerabilities

Use the bug report template for reproducible bugs. For security issues, follow
[SECURITY.md](SECURITY.md) instead of opening a public issue. By participating you agree to the
[Code of Conduct](CODE_OF_CONDUCT.md).
