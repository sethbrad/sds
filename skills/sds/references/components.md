# SDS Component API Catalog

All components are plain JS + JSDoc Lit 3 modules in `resources/components/` and auto-register via `defineElement()`. Import individually or all at once via `index.js`.

---

## `<sds-nav>` (`sds-nav.js`)
Unified monospace top navigation bar shared by portfolio and dashboard routes.

- **Properties**: `brand` (`string`, default `'sds'`), `href` (`string`, default `'/'`), `status-label` (`string`), `status-tone` (`'ok' | 'warn' | 'err' | 'accent' | 'idle'`), `flat` (`boolean`).
- **Slots**: default (`<a>` links; mark active route with `aria-current="page"`), `brand`, `actions` (right-aligned controls).
- **Parts**: `bar`, `brand`, `links`, `status`, `actions`.

```html
<sds-nav brand="seth.dev" href="/" status-label="all systems nominal" status-tone="ok">
  <a href="/portfolio" aria-current="page">portfolio</a>
  <a href="/services">services</a>
  <sds-button slot="actions" size="sm">theme</sds-button>
</sds-nav>
```

---

## `<sds-panel>` (`sds-panel.js`)
Window-style container with optional monospace titlebar, status LED, footer, and crisp offset shadow.

- **Properties**: `heading` (`string`), `meta` (`string`), `status` (`'' | 'ok' | 'warn' | 'err' | 'accent' | 'idle'`), `flat` (`boolean`), `padding` (`'none' | 'sm' | 'md' | 'lg'`).
- **Slots**: default (body), `header` (left of titlebar), `header-actions` (right of titlebar), `footer` (bottom strip).
- **Parts**: `panel`, `header`, `body`, `footer`.

```html
<sds-panel heading="cluster.services" meta="sync 08s ago" status="ok">
  <sds-button slot="header-actions" size="sm">reload</sds-button>
  <!-- body -->
  <span slot="footer" class="sds-mono sds-muted">node: iad-01</span>
</sds-panel>
```

---

## `<sds-button>` (`sds-button.js`)
Tactile crisp-offset button (form-associated via `ElementInternals`) or anchor when `href` is provided.

- **Properties**: `variant` (`'default' | 'primary' | 'ghost' | 'danger'`), `size` (`'sm' | 'md'`), `type` (`'button' | 'submit' | 'reset'`), `disabled` (`boolean`), `loading` (`boolean`), `href` (`string`), `target` (`string`), `rel` (`string`).
- **Slots**: default, `prefix`, `suffix`.
- **Parts**: `control`.

```html
<sds-button variant="primary">run check</sds-button>
<sds-button href="/notes">read notes</sds-button>
<sds-button variant="danger" size="sm">drain node</sds-button>
```

---

## `<sds-badge>` (`sds-badge.js`)
Compact monospace tag, version pill, or status indicator.

- **Properties**: `tone` (`'neutral' | 'accent' | 'ok' | 'warn' | 'err'`), `dot` (`boolean`), `bracketed` (`boolean`, renders `[label]` without box fill).
- **Slots**: default.
- **Parts**: `badge`.

```html
<sds-badge tone="ok" dot>online</sds-badge>
<sds-badge tone="accent">v2.4</sds-badge>
<sds-badge bracketed>2026</sds-badge>
```

---

## `<sds-stat>` (`sds-stat.js`)
Tabular monospace KPI readout well for metrics and quick facts.

- **Properties**: `label` (`string`), `value` (`string`), `delta` (`string`), `tone` (`'default' | 'accent' | 'ok' | 'warn' | 'err'`).
- **Slots**: default (fallback if `value` is omitted).
- **Parts**: `stat`, `label`, `value`, `delta`.

```html
<sds-stat label="uptime" value="99.94%" delta="+0.02% 30d" tone="ok"></sds-stat>
```

---

## `<sds-input>` (`sds-input.js`)
Form-associated monospace input with optional prefix prompt, clear button, hint, and error state.

- **Properties**: `name`, `value`, `type` (`'text'`), `label`, `placeholder`, `prefix`, `hint`, `error`, `clearable` (`boolean`), `disabled`, `readonly`, `required`.
- **Events**: `sds-input` (`{ detail: { value } }`), `sds-change` (`{ detail: { value } }`).
- **Methods**: `focus()`.
- **Parts**: `field`, `label`, `control`, `input`, `message`.

```html
<sds-input label="Filter" prefix="grep:" placeholder="service or state..." clearable></sds-input>
```

---

## `<sds-switch>` (`sds-switch.js`)
Form-associated toggle switch or crisp checkbox.

- **Properties**: `checked` (`boolean`), `variant` (`'switch' | 'checkbox'`), `name`, `value` (`'on'`), `label`, `hint`, `disabled` (`boolean`).
- **Slots**: default (fallback label).
- **Events**: `sds-change` (`{ detail: { checked } }`).
- **Parts**: `wrapper`, `track`, `text`.

```html
<sds-switch label="Maintenance mode" hint="Pauses alert notifications."></sds-switch>
<sds-switch variant="checkbox" checked label="Auto-refresh"></sds-switch>
```

---

## `<sds-tabs>`, `<sds-tab>`, `<sds-tab-panel>` (`sds-tabs.js`)
Keyboard-navigable (`ArrowLeft`, `ArrowRight`, `Home`, `End`) tab group.

- **`<sds-tabs>`**: `active` (`string`), emits `sds-tab-change` (`{ detail: { name } }`), slots `tab` and default, parts `tablist`, `panels`.
- **`<sds-tab>`**: `slot="tab"`, `name` (`string`), `selected` (`boolean`), `disabled` (`boolean`), part `tab`.
- **`<sds-tab-panel>`**: `name` (`string`), `active` (`boolean`).

```html
<sds-tabs active="overview">
  <sds-tab slot="tab" name="overview">overview</sds-tab>
  <sds-tab slot="tab" name="logs">logs</sds-tab>
  <sds-tab-panel name="overview">...</sds-tab-panel>
  <sds-tab-panel name="logs">...</sds-tab-panel>
</sds-tabs>
```

---

## `<sds-callout>` (`sds-callout.js`)
Notice banner with a `3px` semantic left rule and optional dismiss button.

- **Properties**: `tone` (`'info' | 'ok' | 'warn' | 'err'`), `heading` (`string`), `dismissible` (`boolean`).
- **Slots**: default.
- **Events**: `sds-dismiss`.
- **Parts**: `callout`, `heading`, `dismiss`.

---

## `<sds-dialog>` (`sds-dialog.js`)
Native `<dialog>` modal with monospace titlebar, Escape/backdrop close, and footer actions.

- **Properties**: `open` (`boolean`), `heading` (`string`), `meta` (`string`), `static-backdrop` (`boolean`).
- **Slots**: default, `footer`.
- **Methods**: `show()`, `close(reason?)`.
- **Events**: `sds-close` (`{ detail: { reason } }`).
- **Parts**: `dialog`, `header`, `body`, `footer`.
