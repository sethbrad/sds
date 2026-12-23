// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, defineElement } from './sds-shared.js';

/**
 * Compact monospace KPI / metric readout block with tabular numerals.
 * Ideal for service dashboard telemetry and portfolio quick facts.
 *
 * @element sds-stat
 * @slot - Optional custom value markup (used when `value` property is omitted).
 * @csspart stat - Outer metric container.
 * @csspart label - Uppercase monospace label.
 * @csspart value - Tabular metric readout.
 * @csspart delta - Optional sub-label or delta note.
 */
export class SdsStat extends LitElement {
  static properties = {
    /** Uppercase monospace metric label (e.g. "UPTIME" or "MEDIAN RTT"). */
    label: { type: String },
    /** Primary value readout (e.g. "99.94%" or "18ms"). */
    value: { type: String },
    /** Optional secondary delta or context string (e.g. "+0.02% 30d"). */
    delta: { type: String },
    /** Value color emphasis: "default" | "accent" | "ok" | "warn" | "err". */
    tone: { type: String, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    css`
      :host {
        display: block;
      }

      .stat {
        padding: 0.55rem 0.7rem;
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-variant-numeric: tabular-nums;
      }

      .label {
        font-size: var(--sds-text-xs, 0.75rem);
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--sds-text-muted, #4a5d70);
      }

      .value {
        margin-top: 0.2rem;
        font-size: var(--sds-text-lg, 1.125rem);
        font-weight: 600;
        line-height: 1.2;
        color: var(--sds-text, #131d27);
      }

      :host([tone='accent']) .value {
        color: var(--sds-accent, #0f5ea8);
      }

      :host([tone='ok']) .value {
        color: var(--sds-ok, #137a55);
      }

      :host([tone='warn']) .value {
        color: var(--sds-warn, #a86008);
      }

      :host([tone='err']) .value {
        color: var(--sds-err, #be2633);
      }

      .delta {
        margin-top: 0.2rem;
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
      }
    `,
  ];

  constructor() {
    super();
    /** @type {string} */
    this.label = '';
    /** @type {string} */
    this.value = '';
    /** @type {string} */
    this.delta = '';
    /** @type {'default' | 'accent' | 'ok' | 'warn' | 'err'} */
    this.tone = 'default';
  }

  render() {
    return html`
      <div class="stat" part="stat">
        ${this.label ? html`<div class="label" part="label">${this.label}</div>` : nothing}
        <div class="value" part="value">${this.value || html`<slot></slot>`}</div>
        ${this.delta ? html`<div class="delta" part="delta">${this.delta}</div>` : nothing}
      </div>
    `;
  }
}

defineElement('sds-stat', SdsStat);
