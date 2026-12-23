// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

/**
 * Tactile crisp-offset button (or link when `href` is set) with native form participation.
 *
 * @element sds-button
 * @slot - Button label text.
 * @slot prefix - Optional leading icon or glyph.
 * @slot suffix - Optional trailing icon or glyph.
 * @csspart control - Underlying `<button>` or `<a>` element.
 */
export class SdsButton extends LitElement {
  static formAssociated = true;

  static properties = {
    /** Visual style: "default" | "primary" | "ghost" | "danger". */
    variant: { type: String, reflect: true },
    /** Size scale: "sm" | "md". */
    size: { type: String, reflect: true },
    /** Button behavior when not using `href`: "button" | "submit" | "reset". */
    type: { type: String },
    /** Disables interaction. */
    disabled: { type: Boolean, reflect: true },
    /** Displays a subtle monospace loading state and disables clicks. */
    loading: { type: Boolean, reflect: true },
    /** Renders an anchor element styled identically to a button when provided. */
    href: { type: String },
    /** Anchor target attribute (used with `href`). */
    target: { type: String },
    /** Anchor rel attribute (used with `href`). */
    rel: { type: String },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: inline-block;
      }

      .control {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.4rem;
        padding: var(--sds-control-py, 0.375rem) var(--sds-control-px, 0.75rem);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 500;
        line-height: 1.25;
        text-decoration: none;
        white-space: nowrap;
        user-select: none;
        cursor: pointer;
        color: var(--sds-text, #131d27);
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-control, 2px 2px 0 var(--sds-border-strong, #6b7f94));
        transition:
          transform var(--sds-duration-press, 60ms) var(--sds-ease, ease),
          box-shadow var(--sds-duration-press, 60ms) var(--sds-ease, ease),
          background-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease),
          border-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      :host([size='sm']) .control {
        padding: 0.22rem 0.55rem;
        font-size: var(--sds-text-xs, 0.75rem);
      }

      .control:hover:not(:disabled):not([aria-disabled='true']) {
        border-color: var(--sds-accent, #0f5ea8);
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      .control:active:not(:disabled):not([aria-disabled='true']) {
        box-shadow: var(--sds-shadow-control-active, 0px 0px 0 transparent);
        transform: translate(var(--sds-press-x, 2px), var(--sds-press-y, 2px));
      }

      /* Primary variant */
      :host([variant='primary']) .control {
        background: var(--sds-accent, #0f5ea8);
        color: var(--sds-accent-fg, #f8fafc);
        border-color: var(--sds-accent-hover, #0b4b88);
        box-shadow: var(--sds-shadow-control-primary, 2px 2px 0 var(--sds-shadow-color, #2b3b4d));
      }

      :host([variant='primary']) .control:hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--sds-accent-hover, #0b4b88);
        border-color: var(--sds-accent-hover, #0b4b88);
      }

      /* Danger variant */
      :host([variant='danger']) .control {
        background: var(--sds-err-subtle, #fbe3e5);
        color: var(--sds-err, #be2633);
        border-color: var(--sds-err, #be2633);
        box-shadow: 2px 2px 0 var(--sds-err, #be2633);
      }

      :host([variant='danger']) .control:hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--sds-err, #be2633);
        color: var(--sds-accent-fg, #f8fafc);
      }

      /* Ghost variant */
      :host([variant='ghost']) .control {
        background: transparent;
        border-color: transparent;
        box-shadow: none;
        color: var(--sds-text-muted, #4a5d70);
      }

      :host([variant='ghost']) .control:hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--sds-surface-subtle, #e5ecf2);
        border-color: var(--sds-border, #b3c2d1);
        color: var(--sds-text, #131d27);
      }

      :host([variant='ghost']) .control:active:not(:disabled):not([aria-disabled='true']) {
        transform: translateY(1px);
      }

      /* Disabled / Loading */
      .control:disabled,
      .control[aria-disabled='true'] {
        opacity: 0.52;
        cursor: not-allowed;
        box-shadow: none;
      }

      .spinner {
        display: inline-block;
        width: 0.65rem;
        height: 0.65rem;
        border: 1.5px solid currentColor;
        border-right-color: transparent;
        border-radius: 999px;
        animation: sds-spin 650ms linear infinite;
      }

      @keyframes sds-spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .spinner {
          animation: none;
        }
      }
    `,
  ];

  constructor() {
    super();
    /** @type {'default' | 'primary' | 'ghost' | 'danger'} */
    this.variant = 'default';
    /** @type {'sm' | 'md'} */
    this.size = 'md';
    /** @type {'button' | 'submit' | 'reset'} */
    this.type = 'button';
    /** @type {boolean} */
    this.disabled = false;
    /** @type {boolean} */
    this.loading = false;
    /** @type {string} */
    this.href = '';
    /** @type {string} */
    this.target = '';
    /** @type {string} */
    this.rel = '';
    /** @type {ElementInternals | null} */
    this._internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
  }

  /** @param {MouseEvent} e */
  _handleClick(e) {
    if (this.disabled || this.loading) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }

    if (!this.href && this._internals && this._internals.form) {
      if (this.type === 'submit') {
        this._internals.form.requestSubmit();
      } else if (this.type === 'reset') {
        this._internals.form.reset();
      }
    }
  }

  render() {
    const isInactive = this.disabled || this.loading;
    const inner = html`
      ${this.loading ? html`<span class="spinner" aria-hidden="true"></span>` : html`<slot name="prefix"></slot>`}
      <slot></slot>
      <slot name="suffix"></slot>
    `;

    if (this.href) {
      const safeRel = this.rel || (this.target === '_blank' ? 'noopener noreferrer' : undefined);
      return html`
        <a
          class="control"
          part="control"
          href=${isInactive ? nothing : this.href}
          target=${this.target || nothing}
          rel=${safeRel || nothing}
          aria-disabled=${isInactive ? 'true' : nothing}
          aria-busy=${this.loading ? 'true' : nothing}
          tabindex=${isInactive ? '-1' : nothing}
          @click=${this._handleClick}
        >
          ${inner}
        </a>
      `;
    }

    return html`
      <button
        class="control"
        part="control"
        type=${this.type}
        ?disabled=${isInactive}
        aria-busy=${this.loading ? 'true' : nothing}
        @click=${this._handleClick}
      >
        ${inner}
      </button>
    `;
  }
}

defineElement('sds-button', SdsButton);
