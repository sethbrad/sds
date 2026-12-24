# Changelog

All notable changes to **SDS (Seth Design System)** are documented in this file.

This project adheres to [Semantic Versioning](https://semver.org/):
- **MAJOR** (`X.0.0`): Breaking token renames, removed components, or incompatible API changes.
- **MINOR** (`x.Y.0`): New components, new tokens, or backward-compatible CSS/feature additions.
- **PATCH** (`x.y.Z`): Visual polish, bug fixes, documentation updates, and build tweaks.

## [Unreleased]

## [1.1.0] - 2026-12-24

- Expanded `.sds-prose` in `sds-base.css` with full long-form typography (`h1`–`h4`, lists with monospace markers, `<kbd>`, `<mark>`, `<pre><code>`, blockquotes, figures, tables, `<details>`/`<summary>`, and dual-theme Shiki support wired to SDS light/dark modes).
- Added SemVer versioning: `SDS_VERSION` export and version/SHA banners stamped into built `sds.css` and `sds.js` consumer assets, `pnpm run release` script, dynamic version badge on the GitHub Pages showcase, and automated GitHub Releases on `v*` tags.

## [1.0.0] - 2026-12-23

- Initial **Glacier Slate** + **Crisp Offset** token system (`sds-tokens.css`, `sds-base.css`) with zero-dependency system typography and automatic/explicit Light & Dark modes.
- Core 10 Lit 3 + JSDoc (`// @ts-check`) components: `<sds-nav>`, `<sds-panel>`, `<sds-button>`, `<sds-badge>`, `<sds-stat>`, `<sds-input>`, `<sds-switch>`, `<sds-tabs>`/`<sds-tab>`/`<sds-tab-panel>`, `<sds-callout>`, and `<sds-dialog>`.
- Bundled single-file consumer copy script (`copy-sds.mjs`) via `esbuild` with component tree-shaking and `--external-lit` / `--source` options.
- Antigravity skill (`skills/sds/SKILL.md` + `references/`), `pnpm` + Corepack setup, and GitHub Pages showcase deployment.
