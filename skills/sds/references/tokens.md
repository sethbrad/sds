# SDS Tokens & Theming Reference

Source of truth: [sds-tokens.css](../resources/styles/sds-tokens.css) and [sds-base.css](../resources/styles/sds-base.css).

## 1. Glacier Slate Semantic Palette

| Token | Light (`#eef2f6` base) | Dark (`#0e1319` base) | Usage |
| :--- | :--- | :--- | :--- |
| `--sds-bg` | `#eef2f6` | `#0e1319` | Page canvas background |
| `--sds-dot` | `#c2cdd9` | `#202c38` | `1px` dot-grid canvas dots (`16px` gap) |
| `--sds-surface` | `#f8fafc` | `#141b23` | Panels, inputs, default buttons, dialogs |
| `--sds-surface-subtle` | `#e5ecf2` | `#1a232d` | Stat wells, table headers, badges, footers |
| `--sds-surface-header` | `#dde6ee` | `#1c2733` | Panel & dialog monospace titlebars |
| `--sds-border` | `#b3c2d1` | `#2b3b4c` | Hairline dividers, panel & table borders |
| `--sds-border-strong` | `#6b7f94` | `#4f6882` | Interactive control borders & offset shadows |
| `--sds-shadow-color` | `#2b3b4d` | `#05080b` | Solid crisp offset shadow base |
| `--sds-text` | `#131d27` | `#e2eaf2` | Primary body & heading text |
| `--sds-text-muted` | `#4a5d70` | `#8ba0b5` | Metadata, labels, timestamps, secondary prose |
| `--sds-accent` | `#0f5ea8` | `#4da3f5` | Primary buttons, active tab top-bar, focus outline |
| `--sds-accent-hover` | `#0b4b88` | `#73b8fa` | Primary button hover & active border |
| `--sds-accent-fg` | `#f8fafc` | `#0a1118` | Text on `--sds-accent` backgrounds |
| `--sds-accent-subtle` | `#e0eefb` | `#14273b` | Info callouts & accent badges |
| `--sds-link` | `#0f5ea8` | `#68b2f8` | Underlined hyperlinks |
| `--sds-link-visited` | `#5243a8` | `#a79af5` | Visited hyperlinks |
| `--sds-ok` / `--sds-ok-subtle` | `#137a55` / `#dff3eb` | `#38d39f` / `#112c24` | Healthy services, active badges, success notices |
| `--sds-warn` / `--sds-warn-subtle` | `#a86008` / `#fbf0dc` | `#f2b84b` / `#2e2412` | Degraded latency, warning banners |
| `--sds-err` / `--sds-err-subtle` | `#be2633` / `#fbe3e5` | `#f26b74` / `#31161a` | Stalled jobs, validation errors, danger buttons |

## 2. Typography (Zero-Dependency System Stacks)

- `--sds-font-mono`: `ui-monospace, 'Cascadia Code', 'SFMono-Regular', Menlo, Consolas, 'Liberation Mono', monospace`
- `--sds-font-sans`: `system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif`
- **Scale**: `--sds-text-xs` (`12px`), `--sds-text-sm` (`14px`), `--sds-text-base` (`15px`), `--sds-text-lg` (`18px`), `--sds-text-xl` (`22px`), `--sds-text-2xl` (`28px`).
- **Rule of thumb**: Keep all UI chrome (headings, nav, titlebars, buttons, inputs, badges, tables, stats) in `--sds-font-mono` with `font-variant-numeric: tabular-nums`; keep paragraph prose in `--sds-font-sans`.

## 3. Shape, Crisp Offset Shadows & Motion

- `--sds-radius`: `2px` (never puffy rounded corners; only status LED dots use `999px`).
- `--sds-dot-size`: `1px`, `--sds-dot-gap`: `16px`.
- `--sds-shadow-panel`: `2px 2px 0 color-mix(...)` — crisp, zero-blur panel grounding.
- `--sds-shadow-control`: `2px 2px 0 var(--sds-border-strong)` — buttons depress by `translate(var(--sds-press-x), var(--sds-press-y))` (`2px, 2px`) with `--sds-shadow-control-active: 0 0 0 transparent`.
- `--sds-focus-outline`: `2px dotted var(--sds-accent)` with `--sds-focus-offset: 2px`.
- `--sds-duration-press`: `60ms`, `--sds-duration-fast`: `120ms` (automatically `0ms` under `prefers-reduced-motion: reduce`).

## 4. Spacing & Density

- Scale: `--sds-space-1` (`4px`), `--sds-space-2` (`8px`), `--sds-space-3` (`12px`), `--sds-space-4` (`16px`), `--sds-space-5` (`20px`), `--sds-space-6` (`24px`), `--sds-space-8` (`32px`).
- Set `data-sds-density="compact"` on `<html>` or a dashboard section to tighten `--sds-panel-pad` (`12px`) and control padding (`4px 10px`).

## 5. Base CSS Utility Classes (`sds-base.css`)

- Layout: `.sds-canvas`, `.sds-container`, `.sds-container--narrow` (`760px`), `.sds-stack`, `.sds-row`, `.sds-grid`
- Typography: `.sds-heading`, `.sds-eyebrow`, `.sds-mono`, `.sds-muted`, `.sds-prose` (long-form headings, lists, blockquotes, tables, figures, `<kbd>`, `<details>`, `<pre><code>`, and dual-theme `.shiki` support), `.sds-link`
- Structure: `.sds-divider` (dashed), `.sds-divider--solid`, `.sds-table-wrap` + `.sds-table` + `.sds-num`
- Accessibility: `.sds-sr-only`
