# SDS — Seth Design System

A subtle old-internet design system (**Glacier Slate** cool blue grading + **Crisp Offset** tactile system + monospace headers + dotted canvas), implemented as zero-dependency CSS tokens and **Lit 3 + JSDoc** custom elements (`<sds-*>`), packaged as an Antigravity skill.

Built for visual consistency between Seth's **portfolio** and **service dashboard**.

- **Live Showcase**: [https://sethbrad.github.io/sds/](https://sethbrad.github.io/sds/)
- **Releases**: [https://github.com/sethbrad/sds/releases](https://github.com/sethbrad/sds/releases)

## Consuming SDS (GitHub Releases)

Download a pinned release directly into your project—no local `sds` clone, `pnpm`, or bundler required:

```bash
# With GitHub CLI
gh release download v1.1.0 -R sethbrad/sds -p "sds.css" -p "sds.js" -D ./public/sds
```

Or with `curl`:

```bash
mkdir -p ./public/sds
curl -fL "https://github.com/sethbrad/sds/releases/download/v1.1.0/sds.css" -o ./public/sds/sds.css
curl -fL "https://github.com/sethbrad/sds/releases/download/v1.1.0/sds.js" -o ./public/sds/sds.js
```

Then drop two lines into any HTML page (zero build step, zero import map):

```html
<link rel="stylesheet" href="./sds/sds.css" />
<script type="module" src="./sds/sds.js"></script>
```

Built assets include a top banner comment (`/* SDS v1.1.0 (<sha>) */`) and export `SDS_VERSION` from `sds.js` so every consumer stays traceable to an exact release.

## Syncing the Skill Across Devices (Antigravity)

Clone this repo on any machine (Windows, macOS, or Linux) and point Antigravity at `skills/`:

```bash
git clone https://github.com/sethbrad/sds.git ~/sds
```

Then add (or merge into) `~/.gemini/config/skills.json`:

```json
{
  "entries": [
    { "path": "~/sds/skills" }
  ]
}
```

Every Antigravity surface (**App**, **VS Code extension**, and **`agy` CLI**) will automatically discover the `sds` skill. *(You only need `corepack enable && pnpm install` if you're developing SDS locally or cutting releases.)*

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
            └── copy-sds.mjs  # Internal bundler (CI releases & local unreleased testing)
```

## Local Development & Releases

SDS follows **Semantic Versioning** (`package.json` is the single source of truth; see [CHANGELOG.md](./CHANGELOG.md)):

```bash
# One-time dev setup (only needed when editing/building SDS locally)
corepack enable
pnpm install

# Build local bundle or test unreleased edits in another project
pnpm run build
node skills/sds/scripts/copy-sds.mjs ../other-app/public/sds

# Bump version, promote [Unreleased] in CHANGELOG.md, verify build, commit & tag
pnpm run release patch   # or: minor | major | 1.2.0

# Push main and the new vX.Y.Z tag (triggers both GitHub Pages & GitHub Release)
git push origin main --follow-tags
```
