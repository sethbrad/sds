# SDS Composition & Authoring Patterns

## 1. Bridging Portfolio & Service Dashboard

Both apps should feel like rooms in the same building:

- **Shared shell**: Always open pages with `<sds-nav>` using the same `brand` (e.g. `seth.dev`) and cross-linking portfolio routes (`/`, `/notes`) and operational routes (`/services`), with `aria-current="page"` on the current section.
- **Portfolio layout**: Use `.sds-container--narrow` (`760px`) or a 2-column `.sds-grid` with default comfortable density. Lead sections with `.sds-eyebrow` (`// section`) + monospace headings (`h1`/`h2`), readable `.sds-prose` paragraphs, `.sds-divider` dashed rules, and flat index rows paired with `<sds-badge bracketed>`.
- **Service dashboard layout**: Apply `data-sds-density="compact"` on the dashboard root, group telemetry in `<sds-panel heading="service.name" status="ok" meta="...">`, place KPI rows in 3–4 column `<sds-stat>` grids, filter with `<sds-input prefix="grep:" clearable>`, and display dense rows in `.sds-table-wrap > table.sds-table` with `<sds-badge dot>`.

## 2. Theme Toggle Pattern

Persist explicit light/dark selection while respecting OS preference by default:

```js
const root = document.documentElement;
const saved = localStorage.getItem('sds-theme');
if (saved === 'light' || saved === 'dark') {
  root.setAttribute('data-sds-theme', saved);
}

export function toggleSdsTheme() {
  const isDark =
    root.getAttribute('data-sds-theme') === 'dark' ||
    (!root.hasAttribute('data-sds-theme') &&
      window.matchMedia('(prefers-color-scheme: dark)').matches);
  const next = isDark ? 'light' : 'dark';
  root.setAttribute('data-sds-theme', next);
  localStorage.setItem('sds-theme', next);
  return next;
}
```

## 3. Authoring New `<sds-*>` Lit + JSDoc Components

Follow these exact rules when extending SDS so every component matches existing ones:

1. **Plain JS + `// @ts-check`**: No TypeScript compilation required; annotate fields and methods with JSDoc and document `@element`, `@slot`, `@fires`, `@csspart` on the class.
2. **Standard `static properties`**: Never use experimental `@property` / `@customElement` decorators. Initialize every property in `constructor()`.
3. **Shared styles & safe registration**: Import `sdsSharedStyles` (and `sdsLedStyles` if displaying status dots) and `defineElement` from `./sds-shared.js`.
4. **Token fallbacks**: Always reference `--sds-*` custom properties with sensible Glacier Slate light fallbacks (e.g. `var(--sds-border, #b3c2d1)`).
5. **Custom events**: Prefix with `sds-` (e.g. `sds-change`, `sds-select`), and set `{ bubbles: true, composed: true }` so events cross Shadow DOM cleanly.
6. **Form controls**: Set `static formAssociated = true`, guard `attachInternals()`, update `_internals.setFormValue(...)` in `updated()`, and implement `formResetCallback()`.
7. **Accessibility**: Prefer native elements (`<button>`, `<a>`, `<input>`, `<dialog>`) inside Shadow DOM; preserve the `2px dotted` `:focus-visible` outline; respect `prefers-reduced-motion`.

### Minimal Template

```js
// @ts-check
import { LitElement, html, css } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

/**
 * Brief one-line description.
 *
 * @element sds-example
 * @slot - Default content.
 * @csspart root - Outer container.
 */
export class SdsExample extends LitElement {
  static properties = {
    label: { type: String },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: block;
      }
      .root {
        background: var(--sds-surface, #f8fafc);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        padding: var(--sds-space-3, 0.75rem);
      }
    `,
  ];

  constructor() {
    super();
    /** @type {string} */
    this.label = '';
  }

  render() {
    return html`<div class="root" part="root">${this.label}<slot></slot></div>`;
  }
}

defineElement('sds-example', SdsExample);
```
