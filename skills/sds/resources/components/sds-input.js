// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

let inputUid = 0;

/**
 * Form-associated monospace text input with optional label, prefix prompt (e.g. "grep:" or "/"),
 * clear button, hint, and validation error messaging.
 *
 * @element sds-input
 * @fires sds-input - Fired on every keystroke with `{ detail: { value: string } }`.
 * @fires sds-change - Fired on commit/blur or clear with `{ detail: { value: string } }`.
 * @csspart field - Outer wrapper containing label, control, and helper text.
 * @csspart label - Label element.
 * @csspart control - Bordered input wrapper (contains prefix, input, and clear button).
 * @csspart input - Native `<input>` element.
 * @csspart message - Hint or error text below the control.
 */
export class SdsInput extends LitElement {
  static formAssociated = true;

  static properties = {
    /** Form field name. */
    name: { type: String },
    /** Current input value. */
    value: { type: String },
    /** Native input type (text, search, email, url, password, number). */
    type: { type: String },
    /** Visible label above the input. */
    label: { type: String },
    /** Placeholder text. */
    placeholder: { type: String },
    /** Short monospace prefix inside the left side of the box (e.g. "$", "grep:"). */
    prefix: { type: String },
    /** Helper note shown below the input when `error` is empty. */
    hint: { type: String },
    /** Validation error message; switches border and aria-invalid state. */
    error: { type: String },
    /** Shows a compact clear (`×`) button when a value is present. */
    clearable: { type: Boolean, reflect: true },
    /** Disables input interaction. */
    disabled: { type: Boolean, reflect: true },
    /** Makes the input read-only. */
    readonly: { type: Boolean, reflect: true },
    /** Marks the input required. */
    required: { type: Boolean, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: block;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
      }

      label {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 600;
        color: var(--sds-text, #131d27);
      }

      .req {
        color: var(--sds-err, #be2633);
        margin-left: 2px;
      }

      .control {
        display: flex;
        align-items: center;
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-inset, inset 0 1px 2px rgba(43, 59, 77, 0.12));
        transition: border-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      .control:focus-within {
        border-color: var(--sds-accent, #0f5ea8);
        outline: var(--sds-focus-outline, 2px dotted var(--sds-accent, #0f5ea8));
        outline-offset: 1px;
      }

      .control[data-invalid='true'] {
        border-color: var(--sds-err, #be2633);
      }

      :host([disabled]) .control {
        opacity: 0.55;
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      .prefix {
        padding: 0 0.5rem;
        align-self: stretch;
        display: inline-flex;
        align-items: center;
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
        background: var(--sds-surface-subtle, #e5ecf2);
        border-right: 1px solid var(--sds-border, #b3c2d1);
        user-select: none;
      }

      input {
        flex: 1 1 auto;
        min-width: 0;
        width: 100%;
        border: 0;
        background: transparent;
        color: var(--sds-text, #131d27);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: 1.4;
        padding: var(--sds-control-py, 0.375rem) 0.55rem;
        outline: none;
      }

      input::placeholder {
        color: var(--sds-text-muted, #4a5d70);
        opacity: 0.75;
      }

      .clear-btn {
        border: 0;
        background: transparent;
        color: var(--sds-text-muted, #4a5d70);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-sm, 0.875rem);
        line-height: 1;
        padding: 0.2rem 0.45rem;
        cursor: pointer;
      }

      .clear-btn:hover {
        color: var(--sds-text, #131d27);
      }

      .message {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
      }

      .message[data-error='true'] {
        color: var(--sds-err, #be2633);
      }
    `,
  ];

  constructor() {
    super();
    this._id = `sds-input-${++inputUid}`;
    this._initialValue = '';
    /** @type {string} */
    this.name = '';
    /** @type {string} */
    this.value = '';
    /** @type {string} */
    this.type = 'text';
    /** @type {string} */
    this.label = '';
    /** @type {string} */
    this.placeholder = '';
    /** @type {string} */
    this.prefix = '';
    /** @type {string} */
    this.hint = '';
    /** @type {string} */
    this.error = '';
    /** @type {boolean} */
    this.clearable = false;
    /** @type {boolean} */
    this.disabled = false;
    /** @type {boolean} */
    this.readonly = false;
    /** @type {boolean} */
    this.required = false;
    /** @type {ElementInternals | null} */
    this._internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._initialValue = this.value;
  }

  /** @param {Map<string, unknown>} changed */
  updated(changed) {
    if (changed.has('value') && this._internals) {
      this._internals.setFormValue(this.value);
    }
  }

  formResetCallback() {
    this.value = this._initialValue;
  }

  /** Focuses the inner `<input>` element. */
  focus() {
    const el = this.renderRoot.querySelector('input');
    if (el) el.focus();
  }

  /** @param {InputEvent} e */
  _onInput(e) {
    const input = /** @type {HTMLInputElement} */ (e.target);
    this.value = input.value;
    this.dispatchEvent(
      new CustomEvent('sds-input', { detail: { value: this.value }, bubbles: true, composed: true })
    );
  }

  /** @param {Event} e */
  _onChange(e) {
    const input = /** @type {HTMLInputElement} */ (e.target);
    this.value = input.value;
    this.dispatchEvent(
      new CustomEvent('sds-change', { detail: { value: this.value }, bubbles: true, composed: true })
    );
  }

  _clear() {
    this.value = '';
    this.dispatchEvent(new CustomEvent('sds-input', { detail: { value: '' }, bubbles: true, composed: true }));
    this.dispatchEvent(new CustomEvent('sds-change', { detail: { value: '' }, bubbles: true, composed: true }));
    this.focus();
  }

  render() {
    const msgId = `${this._id}-msg`;
    const hasMessage = Boolean(this.error || this.hint);

    return html`
      <div class="field" part="field">
        ${this.label
          ? html`
              <label part="label" for=${this._id}>
                ${this.label}${this.required ? html`<span class="req" aria-hidden="true">*</span>` : nothing}
              </label>
            `
          : nothing}

        <div class="control" part="control" data-invalid=${this.error ? 'true' : 'false'}>
          ${this.prefix ? html`<span class="prefix" aria-hidden="true">${this.prefix}</span>` : nothing}
          <input
            part="input"
            id=${this._id}
            name=${this.name || nothing}
            type=${this.type}
            .value=${this.value}
            placeholder=${this.placeholder || nothing}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            aria-invalid=${this.error ? 'true' : nothing}
            aria-describedby=${hasMessage ? msgId : nothing}
            @input=${this._onInput}
            @change=${this._onChange}
          />
          ${this.clearable && this.value && !this.disabled && !this.readonly
            ? html`
                <button
                  type="button"
                  class="clear-btn"
                  aria-label="Clear input"
                  @click=${this._clear}
                >
                  ×
                </button>
              `
            : nothing}
        </div>

        ${hasMessage
          ? html`
              <div id=${msgId} class="message" part="message" data-error=${this.error ? 'true' : 'false'}>
                ${this.error || this.hint}
              </div>
            `
          : nothing}
      </div>
    `;
  }
}

defineElement('sds-input', SdsInput);
