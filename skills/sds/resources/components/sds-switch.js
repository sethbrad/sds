// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

let switchUid = 0;

/**
 * Form-associated tactile switch or checkbox with crisp offset affordance.
 *
 * @element sds-switch
 * @slot - Label content (used when the `label` property is omitted).
 * @fires sds-change - Fired when toggled with `{ detail: { checked: boolean } }`.
 * @csspart wrapper - Outer `<label>` container.
 * @csspart track - Visual switch track or checkbox box.
 * @csspart text - Label and optional hint container.
 */
export class SdsSwitch extends LitElement {
  static formAssociated = true;

  static properties = {
    /** Checked state. */
    checked: { type: Boolean, reflect: true },
    /** Visual style: "switch" | "checkbox". */
    variant: { type: String, reflect: true },
    /** Form field name. */
    name: { type: String },
    /** Form value submitted when checked. */
    value: { type: String },
    /** Text label beside the control. */
    label: { type: String },
    /** Optional secondary description below the label. */
    hint: { type: String },
    /** Disables interaction. */
    disabled: { type: Boolean, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: inline-block;
      }

      .wrapper {
        display: inline-flex;
        align-items: flex-start;
        gap: 0.55rem;
        cursor: pointer;
        user-select: none;
      }

      :host([disabled]) .wrapper {
        opacity: 0.52;
        cursor: not-allowed;
      }

      .native {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
        margin: 0;
      }

      /* Switch track */
      .track {
        position: relative;
        flex-shrink: 0;
        margin-top: 1px;
        width: 34px;
        height: 18px;
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-inset, inset 0 1px 2px rgba(43, 59, 77, 0.12));
        transition: background-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease),
          border-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      .thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 12px;
        height: 12px;
        background: var(--sds-surface, #f8fafc);
        border: 1px solid var(--sds-border-strong, #6b7f94);
        border-radius: 1px;
        transition: transform var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      :host([checked]) .track {
        background: var(--sds-accent, #0f5ea8);
        border-color: var(--sds-accent-hover, #0b4b88);
      }

      :host([checked]) .thumb {
        transform: translateX(16px);
        background: var(--sds-accent-fg, #f8fafc);
        border-color: var(--sds-accent-hover, #0b4b88);
      }

      /* Checkbox variant */
      :host([variant='checkbox']) .track {
        width: 16px;
        height: 16px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--sds-surface, #f8fafc);
        box-shadow: 1px 1px 0 var(--sds-border-strong, #6b7f94);
      }

      :host([variant='checkbox'][checked]) .track {
        background: var(--sds-accent, #0f5ea8);
        border-color: var(--sds-accent-hover, #0b4b88);
        color: var(--sds-accent-fg, #f8fafc);
      }

      .check-mark {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: 11px;
        font-weight: 700;
        line-height: 1;
      }

      .native:focus-visible + .track {
        outline: var(--sds-focus-outline, 2px dotted var(--sds-accent, #0f5ea8));
        outline-offset: var(--sds-focus-offset, 2px);
      }

      .text {
        display: flex;
        flex-direction: column;
        gap: 0.1rem;
      }

      .label {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text, #131d27);
        line-height: 1.45;
      }

      .hint {
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
        line-height: 1.35;
      }
    `,
  ];

  constructor() {
    super();
    this._id = `sds-switch-${++switchUid}`;
    this._initialChecked = false;
    /** @type {boolean} */
    this.checked = false;
    /** @type {'switch' | 'checkbox'} */
    this.variant = 'switch';
    /** @type {string} */
    this.name = '';
    /** @type {string} */
    this.value = 'on';
    /** @type {string} */
    this.label = '';
    /** @type {string} */
    this.hint = '';
    /** @type {boolean} */
    this.disabled = false;
    /** @type {ElementInternals | null} */
    this._internals = typeof this.attachInternals === 'function' ? this.attachInternals() : null;
  }

  connectedCallback() {
    super.connectedCallback();
    this._initialChecked = this.checked;
  }

  /** @param {Map<string, unknown>} changed */
  updated(changed) {
    if ((changed.has('checked') || changed.has('value')) && this._internals) {
      this._internals.setFormValue(this.checked ? this.value : null);
    }
  }

  formResetCallback() {
    this.checked = this._initialChecked;
  }

  /** @param {Event} e */
  _onChange(e) {
    const input = /** @type {HTMLInputElement} */ (e.target);
    this.checked = input.checked;
    this.dispatchEvent(
      new CustomEvent('sds-change', { detail: { checked: this.checked }, bubbles: true, composed: true })
    );
  }

  render() {
    const isSwitch = this.variant !== 'checkbox';
    return html`
      <label class="wrapper" part="wrapper" for=${this._id}>
        <input
          id=${this._id}
          class="native"
          type="checkbox"
          role=${isSwitch ? 'switch' : nothing}
          name=${this.name || nothing}
          .checked=${this.checked}
          ?disabled=${this.disabled}
          @change=${this._onChange}
        />
        <span class="track" part="track" aria-hidden="true">
          ${isSwitch
            ? html`<span class="thumb"></span>`
            : this.checked
              ? html`<span class="check-mark">✓</span>`
              : nothing}
        </span>
        <span class="text" part="text">
          <span class="label">${this.label || html`<slot></slot>`}</span>
          ${this.hint ? html`<span class="hint">${this.hint}</span>` : nothing}
        </span>
      </label>
    `;
  }
}

defineElement('sds-switch', SdsSwitch);
