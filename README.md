# SDS — Seth Design System

A subtle old-internet design system (**Glacier Slate** cool blue grading + **Crisp Offset** tactile system + monospace headers + dotted canvas), implemented as zero-dependency CSS tokens and **Lit 3 + JSDoc** custom elements (`<sds-*>`), packaged as an Antigravity skill.

Built for visual consistency between Seth's **portfolio** and **service dashboard**.

- **Live Showcase**: [https://sethbrad.github.io/sds/](https://sethbrad.github.io/sds/)

## Repo Layout

```text
sds/
├── package.json              # lit + esbuild for single-file consumer bundles
├── scripts/
│   └── build-site.mjs        # Builds static GitHub Pages showcase (zero CDN)
├── .github/workflows/
│   └── pages.yml             # Auto-deploys showcase to GitHub Pages on push
└── skills/
    └── sds/                  # Antigravity skill root
        ├── SKILL.md
        ├── references/       # tokens.md, components.md, patterns.md
        ├── resources/        # sds-tokens.css, sds-base.css, <sds-*> Lit components
        ├── examples/         # showcase.html
        └── scripts/
            └── copy-sds.mjs  # Builds bundled sds.js + sds.css into any consumer project
```

## Syncing Across Devices (Antigravity)

Clone this repo on any machine (Windows, macOS, or Linux), install build dependencies once with `pnpm` (managed via Corepack), and point Antigravity at `skills/`:

```bash
git clone https://github.com/sethbrad/sds.git ~/sds
cd ~/sds
corepack enable
pnpm install
```

Then add (or merge into) `~/.gemini/config/skills.json`:

```json
{
  "entries": [
    { "path": "~/sds/skills" }
  ]
}
```

*(On this machine, it is currently cloned at `~/.gemini/antigravity/scratch/sds`.)*

Every Antigravity surface (**App**, **VS Code extension**, and **`agy` CLI**) will automatically discover the `sds` skill.

## Building & Copying Assets into a Consumer Project

`copy-sds.mjs` bundles SDS on copy using `esbuild`, so consumers only receive two clean files (`sds.css` and `sds.js`) instead of a folder of loose `.js` files:

```bash
# Bundle all components (with Lit included) + CSS into ./public/sds
node skills/sds/scripts/copy-sds.mjs ./public/sds

# Tree-shake to only the components you need
node skills/sds/scripts/copy-sds.mjs ./public/sds --components=nav,panel,button,badge,stat

# Keep `lit` external (if the consumer already bundles Lit via Vite/npm)
node skills/sds/scripts/copy-sds.mjs ./src/sds --external-lit

# Optional flags: --styles-only | --no-minify | --sourcemap | --source
```

Then drop two lines into any HTML page (zero build step, zero import map):

```html
<link rel="stylesheet" href="./sds/sds.css" />
<script type="module" src="./sds/sds.js"></script>
```
