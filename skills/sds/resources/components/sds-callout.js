// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

/**
 * Notice / alert callout with a crisp 3px semantic left rule and optional dismiss button.
 *
 * @element sds-callout
 * @slot - Callout body content.
 * @fires sds-dismiss - Fired when the user clicks the dismiss control.
 * @csspart callout - Outer callout container.
 * @csspart heading - Optional monospace heading.
 * @csspart dismiss - Dismiss button (when `dismissible` is set).
 */
export class SdsCallout extends LitElement {
  static properties = {
    /** Semantic tone: "info" | "ok" | "warn" | "err". */
    tone: { type: String, reflect: true },
    /** Optional monospace heading line. */
    heading: { type: String },
    /** Allows the user to dismiss the callout. */
    dismissible: { type: Boolean, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: block;
      }

      .callout {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--sds-space-3, 0.75rem);
        padding: 0.65rem 0.85rem;
        background: var(--sds-accent-subtle, #e0eefb);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-left: 3px solid var(--sds-accent, #0f5ea8);
        border-radius: var(--sds-radius, 2px);
        font-size: var(--sds-text-sm, 0.875rem);
        line-height: var(--sds-leading-snug, 1.4);
      }

      :host([tone='ok']) .callout {
        background: var(--sds-ok-subtle, #dff3eb);
        border-left-color: var(--sds-ok, #137a55);
      }

      :host([tone='warn']) .callout {
        background: var(--sds-warn-subtle, #fbf0dc);
        border-left-color: var(--sds-warn, #a86008);
      }

      :host([tone='err']) .callout {
        background: var(--sds-err-subtle, #fbe3e5);
        border-left-color: var(--sds-err, #be2633);
      }

      .content {
        min-width: 0;
        flex: 1 1 auto;
      }

      .heading {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 0.2rem;
        color: var(--sds-text, #131d27);
      }

      .body {
        color: var(--sds-text, #131d27);
      }

      .dismiss {
        border: 1px solid transparent;
        background: transparent;
        color: var(--sds-text-muted, #4a5d70);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-sm, 0.875rem);
        line-height: 1;
        padding: 0.15rem 0.35rem;
        border-radius: var(--sds-radius, 2px);
        cursor: pointer;
        flex-shrink: 0;
      }

      .dismiss:hover {
        color: var(--sds-text, #131d27);
        border-color: var(--sds-border, #b3c2d1);
        background: var(--sds-surface, #f8fafc);
      }
    `,
  ];

  constructor() {
    super();
    /** @type {'info' | 'ok' | 'warn' | 'err'} */
    this.tone = 'info';
    /** @type {string} */
    this.heading = '';
    /** @type {boolean} */
    this.dismissible = false;
  }

  _dismiss() {
    this.hidden = true;
    this.dispatchEvent(new CustomEvent('sds-dismiss', { bubbles: true, composed: true }));
  }

  render() {
    const role = this.tone === 'err' || this.tone === 'warn' ? 'alert' : 'status';
    return html`
      <div class="callout" part="callout" role=${role}>
        <div class="content">
          ${this.heading ? html`<div class="heading" part="heading">${this.heading}</div>` : nothing}
          <div class="body"><slot></slot></div>
        </div>
        ${this.dismissible
          ? html`
              <button
                type="button"
                class="dismiss"
                part="dismiss"
                aria-label="Dismiss notice"
                @click=${this._dismiss}
              >
                ×
              </button>
            `
          : nothing}
      </div>
    `;
  }
}

defineElement('sds-callout', SdsCallout);
