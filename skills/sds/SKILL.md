---
name: sds
description: >-
  Seth Design System (SDS) — a subtle old-internet visual language and Lit 3 + JSDoc
  Web Components implementation (`<sds-*>`, `--sds-*`) for building consistent UIs
  across Seth's portfolio and service dashboard. Use this skill whenever creating,
  styling, or updating frontend pages, components, dashboards, or portfolio views
  that should follow SDS.
---

# Seth Design System (SDS)

SDS provides a unified **subtle old-internet utility** aesthetic shared between Seth's **portfolio** and **service dashboard**, implemented as zero-dependency **CSS custom properties** and **Lit 3 + JSDoc** custom elements (`<sds-*>`).

## Visual Identity (Non-Negotiable Core)

- **Color Grading — Glacier Slate**: Cool, low-chroma slate neutrals with a subtle blue undertone in both Light (`#eef2f6` canvas / `#f8fafc` surface) and Dark (`#0e1319` canvas / `#141b23` surface) modes. Never use pure `#000`/`#fff` or warm grays.
- **Dotted Canvas**: Page background uses a subtle `1px` dot grid on a `16px` pitch (`--sds-dot` over `--sds-bg`).
- **Tactile Grammar — Crisp Offset**: `1px` crisp borders, tight `2px` radius (`--sds-radius`), zero soft/blurry drop shadows—only solid `2px 2px 0` offset shadows that press flat (`translate(2px, 2px)`) on `:active`, and `2px dotted` `:focus-visible` outlines.
- **Typography (Zero-Dependency)**: System **monospace** (`--sds-font-mono`, tabular numerals) for headers, panel titlebars, nav, controls, badges, and tables; clean system **sans-serif** (`--sds-font-sans`) for body prose.
- **Honest Links**: Classic underlined links (`--sds-link`) with distinct `:visited` state (`--sds-link-visited`).

## Bundled Implementation & References

Read only the reference files you need for the task:

- **Tokens & Theming**: [references/tokens.md](./references/tokens.md)
- **Component API Catalog (`<sds-*>`)**: [references/components.md](./references/components.md)
- **Composition & Authoring Patterns**: [references/patterns.md](./references/patterns.md)
- **Drop-in Styles Source**: [sds-tokens.css](./resources/styles/sds-tokens.css) and [sds-base.css](./resources/styles/sds-base.css)
- **Lit + JSDoc Components Source**: [resources/components/index.js](./resources/components/index.js)
- **Complete Reference Page**: [examples/showcase.html](./examples/showcase.html)

## Workflow: Using SDS in a Project

### 1. Download a pinned GitHub Release (Default)

Pull the prebuilt, version-stamped `sds.css` and `sds.js` (Lit runtime bundled in) from a pinned release on [`sethbrad/sds`](https://github.com/sethbrad/sds/releases):

```bash
# With GitHub CLI (replace v1.1.0 with the latest release tag)
gh release download v1.1.0 -R sethbrad/sds -p "sds.css" -p "sds.js" -D ./public/sds
```

Or with `curl` (no GitHub auth or local tooling required):

```bash
mkdir -p ./public/sds
curl -fL "https://github.com/sethbrad/sds/releases/download/v1.1.0/sds.css" -o ./public/sds/sds.css
curl -fL "https://github.com/sethbrad/sds/releases/download/v1.1.0/sds.js" -o ./public/sds/sds.js
```

Both files carry a `/* SDS vX.Y.Z (<sha>) */` header banner and `sds.js` exports `SDS_VERSION` so consumers stay traceable to an exact release.

> **Testing unreleased local SDS edits**: Only when actively developing SDS locally before cutting a tag, run `node "<skill-dir>/scripts/copy-sds.mjs" ./public/sds` (supports `--components=...`, `--styles-only`, `--no-minify`, `--sourcemap`, `--source`).

### 2. Include in any page or app

Because `sds.js` bundles Lit, consumers need **zero build config, zero npm packages, and zero import maps**:

```html
<link rel="stylesheet" href="./sds/sds.css" />
<script type="module" src="./sds/sds.js"></script>
```

### 3. Theming & Density

- **Auto dark mode** works out of the box via `prefers-color-scheme`.
- Force a theme on `<html>` or any subtree with `data-sds-theme="light"` or `data-sds-theme="dark"`.
- Enable tighter dashboard spacing on a container or `<html>` with `data-sds-density="compact"`.

### 4. Extending SDS with New Components

When authoring a new `<sds-*>` element, follow [references/patterns.md](./references/patterns.md):
1. Plain ES module with `// @ts-check` and JSDoc (`@element`, `@slot`, `@fires`, `@csspart`).
2. Standard Lit 3 `static properties = { ... }` (no TypeScript decorators).
3. Compose `sdsSharedStyles` (and `sdsLedStyles` if needed) from `./sds-shared.js`, consume `--sds-*` tokens with fallbacks, and register via `defineElement('sds-...', ClassName)`.
4. Use `static formAssociated = true` + `attachInternals()` for any form control.

## Verification Checklist

- [ ] Both Light (`data-sds-theme="light"`) and Dark (`data-sds-theme="dark"`) modes maintain crisp border and text contrast.
- [ ] All custom CSS uses `--sds-*` tokens (no hardcoded brand hexes, no blurry `box-shadow`, no rounded pills `> 2px` except LED dots).
- [ ] Headings, titlebars, controls, and numeric readouts use monospace (`--sds-font-mono`, `tabular-nums`); body paragraphs use sans (`--sds-font-sans`).
- [ ] Keyboard navigation (`Tab`, `Enter`/`Space`, arrow keys in `<sds-tabs>`, `Escape` in `<sds-dialog>`) shows the `2px dotted` focus outline.
