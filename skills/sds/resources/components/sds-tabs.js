// @ts-check
import { LitElement, html, css } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

/**
 * Individual tab trigger used inside `<sds-tabs slot="tab">`.
 *
 * @element sds-tab
 * @slot - Tab label text.
 * @csspart tab - Inner button element.
 */
export class SdsTab extends LitElement {
  static properties = {
    /** Unique identifier matched against `<sds-tab-panel name="...">`. */
    name: { type: String, reflect: true },
    /** Active selection state (managed automatically by `<sds-tabs>`). */
    selected: { type: Boolean, reflect: true },
    /** Disables selecting this tab. */
    disabled: { type: Boolean, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: inline-block;
      }

      button {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.45rem 0.75rem;
        margin-bottom: -1px;
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 500;
        color: var(--sds-text-muted, #4a5d70);
        background: transparent;
        border: 1px solid transparent;
        border-bottom: 1px solid transparent;
        border-radius: var(--sds-radius, 2px) var(--sds-radius, 2px) 0 0;
        cursor: pointer;
        white-space: nowrap;
      }

      button:hover:not(:disabled) {
        color: var(--sds-text, #131d27);
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      :host([selected]) button {
        color: var(--sds-text, #131d27);
        font-weight: 600;
        background: var(--sds-surface, #f8fafc);
        border-color: var(--sds-border, #b3c2d1);
        border-bottom-color: var(--sds-surface, #f8fafc);
        box-shadow: inset 0 2px 0 var(--sds-accent, #0f5ea8);
      }

      button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
    `,
  ];

  constructor() {
    super();
    /** @type {string} */
    this.name = '';
    /** @type {boolean} */
    this.selected = false;
    /** @type {boolean} */
    this.disabled = false;
  }

  /** Focuses the inner tab button. */
  focusTab() {
    const btn = this.renderRoot.querySelector('button');
    if (btn) btn.focus();
  }

  _onClick() {
    if (this.disabled) return;
    this.dispatchEvent(
      new CustomEvent('sds-tab-select', { detail: { name: this.name }, bubbles: true, composed: true })
    );
  }

  render() {
    return html`
      <button
        part="tab"
        type="button"
        role="tab"
        aria-selected=${this.selected ? 'true' : 'false'}
        tabindex=${this.selected ? '0' : '-1'}
        ?disabled=${this.disabled}
        @click=${this._onClick}
      >
        <slot></slot>
      </button>
    `;
  }
}

/**
 * Tab content panel paired with `<sds-tab name="...">` inside `<sds-tabs>`.
 *
 * @element sds-tab-panel
 * @slot - Panel contents.
 */
export class SdsTabPanel extends LitElement {
  static properties = {
    /** Identifier matched against `<sds-tab name="...">`. */
    name: { type: String, reflect: true },
    /** Active visibility state (managed automatically by `<sds-tabs>`). */
    active: { type: Boolean, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: block;
      }

      :host(:not([active])) {
        display: none;
      }
    `,
  ];

  constructor() {
    super();
    /** @type {string} */
    this.name = '';
    /** @type {boolean} */
    this.active = false;
  }

  render() {
    return html`<div role="tabpanel"><slot></slot></div>`;
  }
}

/**
 * Accessible keyboard-navigable tab container.
 * Place `<sds-tab slot="tab" name="...">` triggers in the `tab` slot and matching
 * `<sds-tab-panel name="...">` panels in the default slot.
 *
 * @element sds-tabs
 * @slot tab - One or more `<sds-tab>` elements.
 * @slot - One or more `<sds-tab-panel>` elements.
 * @fires sds-tab-change - Fired when active tab changes with `{ detail: { name: string } }`.
 * @csspart tablist - Horizontal tab strip header.
 * @csspart panels - Panels body wrapper.
 */
export class SdsTabs extends LitElement {
  static properties = {
    /** Name of the currently active tab. Defaults to the first non-disabled tab. */
    active: { type: String, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: block;
      }

      .tablist {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        gap: 0.25rem;
        border-bottom: 1px solid var(--sds-border, #b3c2d1);
        padding: 0 0.25rem;
      }

      .panels {
        padding-top: var(--sds-space-4, 1rem);
      }
    `,
  ];

  constructor() {
    super();
    /** @type {string} */
    this.active = '';
  }

  /** @returns {SdsTab[]} */
  _getTabs() {
    const slot = /** @type {HTMLSlotElement | null} */ (this.renderRoot.querySelector('slot[name="tab"]'));
    if (!slot) return [];
    return /** @type {SdsTab[]} */ (
      slot.assignedElements({ flatten: true }).filter((el) => el.tagName.toLowerCase() === 'sds-tab')
    );
  }

  /** @returns {SdsTabPanel[]} */
  _getPanels() {
    const slot = /** @type {HTMLSlotElement | null} */ (this.renderRoot.querySelector('slot:not([name])'));
    if (!slot) return [];
    return /** @type {SdsTabPanel[]} */ (
      slot.assignedElements({ flatten: true }).filter((el) => el.tagName.toLowerCase() === 'sds-tab-panel')
    );
  }

  _sync() {
    const tabs = this._getTabs();
    const panels = this._getPanels();
    if (!tabs.length) return;

    const validActive = tabs.find((t) => t.name === this.active && !t.disabled);
    const chosen = validActive || tabs.find((t) => !t.disabled) || tabs[0];
    if (chosen && this.active !== chosen.name) {
      this.active = chosen.name;
    }

    for (const tab of tabs) {
      tab.selected = tab.name === this.active;
    }
    for (const panel of panels) {
      panel.active = panel.name === this.active;
    }
  }

  /** @param {Map<string, unknown>} changed */
  updated(changed) {
    if (changed.has('active')) {
      this._sync();
    }
  }

  /** @param {string} name */
  _selectTab(name) {
    if (this.active === name) return;
    this.active = name;
    this._sync();
    this.dispatchEvent(new CustomEvent('sds-tab-change', { detail: { name }, bubbles: true, composed: true }));
  }

  /** @param {CustomEvent<{ name: string }>} e */
  _onTabSelect(e) {
    e.stopPropagation();
    this._selectTab(e.detail.name);
  }

  /** @param {KeyboardEvent} e */
  _onKeyDown(e) {
    const enabled = this._getTabs().filter((t) => !t.disabled);
    if (!enabled.length) return;
    const idx = enabled.findIndex((t) => t.name === this.active);
    let nextIdx = -1;

    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % enabled.length;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + enabled.length) % enabled.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = enabled.length - 1;

    if (nextIdx >= 0) {
      e.preventDefault();
      const target = enabled[nextIdx];
      this._selectTab(target.name);
      target.focusTab();
    }
  }

  render() {
    return html`
      <div
        class="tablist"
        part="tablist"
        role="tablist"
        @sds-tab-select=${this._onTabSelect}
        @keydown=${this._onKeyDown}
      >
        <slot name="tab" @slotchange=${this._sync}></slot>
      </div>
      <div class="panels" part="panels">
        <slot @slotchange=${this._sync}></slot>
      </div>
    `;
  }
}

defineElement('sds-tab', SdsTab);
defineElement('sds-tab-panel', SdsTabPanel);
defineElement('sds-tabs', SdsTabs);
