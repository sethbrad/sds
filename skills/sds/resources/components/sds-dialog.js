// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

/**
 * Native `<dialog>`-backed modal window with monospace titlebar, Escape/backdrop
 * handling, and crisp offset elevation.
 *
 * @element sds-dialog
 * @slot - Main dialog body content.
 * @slot footer - Optional right-aligned action buttons in the dialog footer.
 * @fires sds-close - Fired when the dialog closes with `{ detail: { reason: string } }`.
 * @csspart dialog - Native `<dialog>` box.
 * @csspart header - Monospace titlebar.
 * @csspart body - Main content area.
 * @csspart footer - Footer strip.
 */
export class SdsDialog extends LitElement {
  static properties = {
    /** Opens or closes the modal dialog. */
    open: { type: Boolean, reflect: true },
    /** Monospace titlebar heading. */
    heading: { type: String },
    /** Optional secondary metadata in the titlebar. */
    meta: { type: String },
    /** Prevents closing when clicking the backdrop outside the dialog. */
    staticBackdrop: { type: Boolean, attribute: 'static-backdrop' },
    /** @private */
    _hasFooter: { type: Boolean, state: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      dialog {
        width: min(520px, calc(100vw - 2rem));
        max-height: calc(100vh - 2rem);
        padding: 0;
        margin: auto;
        color: var(--sds-text, #131d27);
        background: var(--sds-surface, #f8fafc);
        border: 1px solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: 4px 4px 0 color-mix(in srgb, var(--sds-shadow-color, #2b3b4d) 45%, transparent);
        overflow: hidden;
      }

      dialog::backdrop {
        background: color-mix(in srgb, var(--sds-glacier-950, #0e1319) 55%, transparent);
        backdrop-filter: blur(1px);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.5rem 0.75rem;
        background: var(--sds-surface-header, #dde6ee);
        border-bottom: 1px solid var(--sds-border, #b3c2d1);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
      }

      .title-wrap {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-width: 0;
      }

      .title {
        font-weight: 700;
        color: var(--sds-text, #131d27);
      }

      .meta {
        color: var(--sds-text-muted, #4a5d70);
      }

      .close-btn {
        border: 1px solid var(--sds-border-strong, #6b7f94);
        background: var(--sds-surface, #f8fafc);
        color: var(--sds-text, #131d27);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: 1;
        padding: 0.2rem 0.45rem;
        border-radius: var(--sds-radius, 2px);
        cursor: pointer;
      }

      .close-btn:hover {
        border-color: var(--sds-accent, #0f5ea8);
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      .body {
        padding: var(--sds-space-4, 1rem);
        overflow-y: auto;
        max-height: calc(100vh - 10rem);
      }

      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.6rem 0.75rem;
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
    /** @type {boolean} */
    this.open = false;
    /** @type {string} */
    this.heading = '';
    /** @type {string} */
    this.meta = '';
    /** @type {boolean} */
    this.staticBackdrop = false;
    this._hasFooter = false;
    this._closeReason = 'programmatic';
  }

  /** Opens the modal dialog. */
  show() {
    this.open = true;
  }

  /**
   * Closes the modal dialog.
   * @param {string} [reason='programmatic']
   */
  close(reason = 'programmatic') {
    this._closeReason = reason;
    this.open = false;
  }

  /** @param {Map<string, unknown>} changed */
  updated(changed) {
    if (!changed.has('open')) return;
    const dialog = /** @type {HTMLDialogElement | null} */ (this.renderRoot.querySelector('dialog'));
    if (!dialog) return;

    if (this.open && !dialog.open) {
      dialog.showModal();
    } else if (!this.open && dialog.open) {
      dialog.close(this._closeReason);
    }
  }

  /** @param {Event} e */
  _onCancel(e) {
    e.preventDefault();
    this.close('escape');
  }

  _onNativeClose() {
    if (this.open) this.open = false;
    const reason = this._closeReason || 'close';
    this._closeReason = 'programmatic';
    this.dispatchEvent(new CustomEvent('sds-close', { detail: { reason }, bubbles: true, composed: true }));
  }

  /** @param {MouseEvent} e */
  _onDialogClick(e) {
    if (this.staticBackdrop) return;
    const dialog = /** @type {HTMLDialogElement} */ (e.currentTarget);
    if (e.target === dialog) {
      this.close('backdrop');
    }
  }

  /** @param {Event} e */
  _onFooterSlot(e) {
    const slot = /** @type {HTMLSlotElement} */ (e.target);
    this._hasFooter = slot.assignedNodes({ flatten: true }).some(
      (n) => n.nodeType === Node.ELEMENT_NODE || (n.textContent && n.textContent.trim().length > 0)
    );
  }

  render() {
    return html`
      <dialog
        part="dialog"
        aria-label=${this.heading || 'Dialog'}
        @cancel=${this._onCancel}
        @close=${this._onNativeClose}
        @click=${this._onDialogClick}
      >
        <header class="header" part="header">
          <div class="title-wrap">
            ${this.heading ? html`<span class="title">${this.heading}</span>` : nothing}
            ${this.meta ? html`<span class="meta">${this.meta}</span>` : nothing}
          </div>
          <button
            type="button"
            class="close-btn"
            aria-label="Close dialog"
            @click=${() => this.close('button')}
          >
            [×]
          </button>
        </header>

        <div class="body" part="body">
          <slot></slot>
        </div>

        <footer class="footer" part="footer" ?hidden=${!this._hasFooter}>
          <slot name="footer" @slotchange=${this._onFooterSlot}></slot>
        </footer>
      </dialog>
    `;
  }
}

defineElement('sds-dialog', SdsDialog);
