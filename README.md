# SDS — Seth Design System

A subtle old-internet design system (**Glacier Slate** cool blue grading + **Crisp Offset** tactile system + monospace headers + dotted canvas), implemented as zero-dependency CSS tokens and **Lit 3 + JSDoc** custom elements (`<sds-*>`), packaged as an Antigravity skill.

Built for visual consistency between Seth's **portfolio** and **service dashboard**.

- **Live Showcase**: [https://sethbrad.github.io/sds/](https://sethbrad.github.io/sds/)

## Repo Layout

```text
sds/
├── CHANGELOG.md              # SemVer release history
├── package.json              # Version source of truth, lit + esbuild
├── scripts/
│   ├── build-site.mjs        # Builds static GitHub Pages showcase (zero CDN)
│   └── release.mjs           # Bumps version, updates CHANGELOG, builds & tags
├── .github/workflows/
│   ├── pages.yml             # Auto-deploys showcase to GitHub Pages on push
│   └── release.yml           # Publishes GitHub Release + bundled assets on v* tags
└── skills/
    └── sds/                  # Antigravity skill root
        ├── SKILL.md
        ├── references/       # tokens.md, components.md, patterns.md
        ├── resources/        # sds-tokens.css, sds-base.css, <sds-*> Lit components
        ├── examples/         # showcase.html
        └── scripts/
            └── copy-sds.mjs  # Builds version-stamped sds.js + sds.css into any consumer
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

Built assets include a top banner comment (`/* SDS v1.1.0 (<sha>) */`) and export `SDS_VERSION` from `sds.js` so every consumer stays traceable to an exact release.

## Versioning & Releases

SDS follows **Semantic Versioning** (`package.json` is the single source of truth; see [CHANGELOG.md](./CHANGELOG.md)):

```bash
# Bump version, promote [Unreleased] in CHANGELOG.md, verify build, commit & tag
pnpm run release patch   # or: minor | major | 1.2.0

# Push main and the new vX.Y.Z tag (triggers both GitHub Pages & GitHub Release)
git push origin main --follow-tags
```
