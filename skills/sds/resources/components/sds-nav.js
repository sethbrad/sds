// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, sdsLedStyles, defineElement } from './sds-shared.js';

/**
 * Unified top navigation bar shared across portfolio and service dashboard views.
 *
 * @element sds-nav
 * @slot - Navigation links (`<a>` elements; use `aria-current="page"` for the active route).
 * @slot brand - Custom brand markup (overrides the `brand` text property).
 * @slot actions - Right-aligned utility controls (e.g., theme toggle, quick actions).
 * @csspart bar - Outer navigation bar container.
 * @csspart brand - Brand link/text element.
 * @csspart links - Navigation links list wrapper.
 * @csspart status - Optional live status pill.
 * @csspart actions - Right-side actions container.
 */
export class SdsNav extends LitElement {
  static properties = {
    /** Brand label displayed on the left (e.g. "seth.dev"). */
    brand: { type: String },
    /** Optional destination URL for the brand label. */
    href: { type: String },
    /** Optional compact status text shown on the right (e.g. "all systems nominal"). */
    statusLabel: { type: String, attribute: 'status-label' },
    /** Status LED tone: "ok" | "warn" | "err" | "accent" | "idle". */
    statusTone: { type: String, attribute: 'status-tone' },
    /** Removes the crisp offset shadow when true. */
    flat: { type: Boolean, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    sdsLedStyles,
    css`
      :host {
        display: block;
      }

      nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem) var(--sds-space-4, 1rem);
        padding: var(--sds-space-2, 0.5rem) var(--sds-space-3, 0.75rem);
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-panel, 2px 2px 0 rgba(43, 59, 77, 0.24));
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
      }

      :host([flat]) nav {
        box-shadow: none;
      }

      .left,
      .right {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sds-space-2, 0.5rem) var(--sds-space-3, 0.75rem);
        min-width: 0;
      }

      .brand {
        font-weight: 700;
        color: var(--sds-text, #131d27);
        text-decoration: none;
        letter-spacing: -0.01em;
      }

      a.brand:hover {
        color: var(--sds-accent, #0f5ea8);
        text-decoration: underline;
        text-underline-offset: 3px;
      }

      .sep {
        color: var(--sds-border-strong, #6b7f94);
        user-select: none;
      }

      .links {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sds-space-3, 0.75rem);
      }

      ::slotted(a) {
        color: var(--sds-link, #0f5ea8);
        text-decoration: underline;
        text-underline-offset: 3px;
        text-decoration-thickness: 1px;
      }

      ::slotted(a:hover) {
        text-decoration-thickness: 2px;
      }

      ::slotted(a[aria-current='page']) {
        color: var(--sds-text, #131d27);
        font-weight: 700;
        text-decoration: none;
        background: var(--sds-surface-subtle, #e5ecf2);
        padding: 1px 6px;
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
      }

      .status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 7px;
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        color: var(--sds-text-muted, #4a5d70);
      }
    `,
  ];

  constructor() {
    super();
    /** @type {string} */
    this.brand = 'sds';
    /** @type {string} */
    this.href = '/';
    /** @type {string} */
    this.statusLabel = '';
    /** @type {'ok' | 'warn' | 'err' | 'accent' | 'idle'} */
    this.statusTone = 'ok';
    /** @type {boolean} */
    this.flat = false;
  }

  render() {
    const brandNode = this.href
      ? html`<a class="brand" part="brand" href=${this.href}><slot name="brand">${this.brand}</slot></a>`
      : html`<span class="brand" part="brand"><slot name="brand">${this.brand}</slot></span>`;

    return html`
      <nav part="bar" aria-label="Primary">
        <div class="left">
          ${brandNode}
          <span class="sep" aria-hidden="true">/</span>
          <div class="links" part="links">
            <slot></slot>
          </div>
        </div>
        <div class="right" part="actions">
          ${this.statusLabel
            ? html`
                <span class="status" part="status">
                  <span class="led" data-tone=${this.statusTone} aria-hidden="true"></span>
                  <span>${this.statusLabel}</span>
                </span>
              `
            : nothing}
          <slot name="actions"></slot>
        </div>
      </nav>
    `;
  }
}

defineElement('sds-nav', SdsNav);
