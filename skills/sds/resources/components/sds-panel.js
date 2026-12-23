// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, sdsLedStyles, defineElement } from './sds-shared.js';

/**
 * Window-inspired panel container with an optional monospace titlebar, status LED,
 * and crisp offset elevation. Works equally for portfolio sections and dashboard widgets.
 *
 * @element sds-panel
 * @slot - Main body content.
 * @slot header - Custom left-side titlebar content (appended after status LED).
 * @slot header-actions - Right-side titlebar metadata or controls.
 * @slot footer - Optional bottom footer strip separated by a 1px border.
 * @csspart panel - Outer panel surface.
 * @csspart header - Monospace titlebar bar.
 * @csspart body - Main content region.
 * @csspart footer - Optional footer region.
 */
export class SdsPanel extends LitElement {
  static properties = {
    /** Monospace titlebar heading (e.g. "README.md" or "cluster.services"). */
    heading: { type: String },
    /** Secondary right-aligned monospace metadata (e.g. "rev 2026.12" or "sync 08s ago"). */
    meta: { type: String },
    /** Optional titlebar status LED: "" | "ok" | "warn" | "err" | "accent" | "idle". */
    status: { type: String },
    /** Removes the crisp offset drop shadow (useful for nested panels). */
    flat: { type: Boolean, reflect: true },
    /** Body padding scale: "none" | "sm" | "md" | "lg". */
    padding: { type: String, reflect: true },
    /** @private */
    _hasHeaderSlot: { type: Boolean, state: true },
    /** @private */
    _hasHeaderActions: { type: Boolean, state: true },
    /** @private */
    _hasFooterSlot: { type: Boolean, state: true },
  };

  static styles = [
    sdsSharedStyles,
    sdsLedStyles,
    css`
      :host {
        display: block;
      }

      .panel {
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-panel, 2px 2px 0 rgba(43, 59, 77, 0.24));
        overflow: hidden;
      }

      :host([flat]) .panel {
        box-shadow: none;
      }

      .header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.45rem 0.7rem;
        background: var(--sds-surface-header, #dde6ee);
        border-bottom: 1px solid var(--sds-border, #b3c2d1);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: var(--sds-leading-tight, 1.25);
        letter-spacing: 0.01em;
      }

      .header[hidden] {
        display: none;
      }

      .header-left,
      .header-right {
        display: flex;
        align-items: center;
        gap: var(--sds-space-2, 0.5rem);
        min-width: 0;
      }

      .title {
        font-weight: 600;
        color: var(--sds-text, #131d27);
      }

      .meta {
        color: var(--sds-text-muted, #4a5d70);
        font-variant-numeric: tabular-nums;
      }

      .body {
        padding: var(--sds-panel-pad, var(--sds-space-4, 1rem));
      }

      :host([padding='none']) .body {
        padding: 0;
      }

      :host([padding='sm']) .body {
        padding: var(--sds-space-3, 0.75rem);
      }

      :host([padding='lg']) .body {
        padding: var(--sds-space-6, 1.5rem);
      }

      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.55rem 0.75rem;
        background: var(--sds-surface-subtle, #e5ecf2);
        border-top: 1px solid var(--sds-border, #b3c2d1);
      }

      .footer[hidden] {
        display: none;
      }
    `,
  ];

  constructor() {
    super();
    /** @type {string} */
    this.heading = '';
    /** @type {string} */
    this.meta = '';
    /** @type {'' | 'ok' | 'warn' | 'err' | 'accent' | 'idle'} */
    this.status = '';
    /** @type {boolean} */
    this.flat = false;
    /** @type {'none' | 'sm' | 'md' | 'lg'} */
    this.padding = 'md';
    this._hasHeaderSlot = false;
    this._hasHeaderActions = false;
    this._hasFooterSlot = false;
  }

  /**
   * @param {Event} e
   * @param {'_hasHeaderSlot' | '_hasHeaderActions' | '_hasFooterSlot'} prop
   */
  _onSlotChange(e, prop) {
    const slot = /** @type {HTMLSlotElement} */ (e.target);
    this[prop] = slot.assignedNodes({ flatten: true }).some(
      (n) => n.nodeType === Node.ELEMENT_NODE || (n.textContent && n.textContent.trim().length > 0)
    );
  }

  render() {
    const showHeader = Boolean(
      this.heading || this.meta || this.status || this._hasHeaderSlot || this._hasHeaderActions
    );

    return html`
      <section class="panel" part="panel">
        <header class="header" part="header" ?hidden=${!showHeader}>
          <div class="header-left">
            ${this.status ? html`<span class="led" data-tone=${this.status} aria-hidden="true"></span>` : nothing}
            ${this.heading ? html`<span class="title">${this.heading}</span>` : nothing}
            <slot name="header" @slotchange=${(e) => this._onSlotChange(e, '_hasHeaderSlot')}></slot>
          </div>
          <div class="header-right">
            ${this.meta ? html`<span class="meta">${this.meta}</span>` : nothing}
            <slot name="header-actions" @slotchange=${(e) => this._onSlotChange(e, '_hasHeaderActions')}></slot>
          </div>
        </header>

        <div class="body" part="body">
          <slot></slot>
        </div>

        <footer class="footer" part="footer" ?hidden=${!this._hasFooterSlot}>
          <slot name="footer" @slotchange=${(e) => this._onSlotChange(e, '_hasFooterSlot')}></slot>
        </footer>
      </section>
    `;
  }
}

defineElement('sds-panel', SdsPanel);
