// @ts-check
import { LitElement, html, css, nothing } from 'lit';
import { sdsSharedStyles, sdsLedStyles, defineElement } from './sds-shared.js';

/**
 * Compact monospace tag or status pill. Supports an optional LED dot and
 * classic bracketed index notation (`[v2.4]`).
 *
 * @element sds-badge
 * @slot - Badge label text.
 * @csspart badge - Outer badge span.
 */
export class SdsBadge extends LitElement {
  static properties = {
    /** Semantic color tone: "neutral" | "accent" | "ok" | "warn" | "err". */
    tone: { type: String, reflect: true },
    /** Shows a leading status LED dot. */
    dot: { type: Boolean, reflect: true },
    /** Renders subtle square brackets around the label (e.g. "[2026]"). */
    bracketed: { type: Boolean, reflect: true },
  };

  static styles = [
    sdsSharedStyles,
    sdsLedStyles,
    css`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.1rem 0.45rem;
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: 1.35;
        font-variant-numeric: tabular-nums;
        color: var(--sds-text-muted, #4a5d70);
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        white-space: nowrap;
      }

      :host([tone='accent']) .badge {
        color: var(--sds-accent, #0f5ea8);
        background: var(--sds-accent-subtle, #e0eefb);
        border-color: color-mix(in srgb, var(--sds-accent, #0f5ea8) 45%, var(--sds-border, #b3c2d1));
      }

      :host([tone='ok']) .badge {
        color: var(--sds-ok, #137a55);
        background: var(--sds-ok-subtle, #dff3eb);
        border-color: color-mix(in srgb, var(--sds-ok, #137a55) 45%, var(--sds-border, #b3c2d1));
      }

      :host([tone='warn']) .badge {
        color: var(--sds-warn, #a86008);
        background: var(--sds-warn-subtle, #fbf0dc);
        border-color: color-mix(in srgb, var(--sds-warn, #a86008) 45%, var(--sds-border, #b3c2d1));
      }

      :host([tone='err']) .badge {
        color: var(--sds-err, #be2633);
        background: var(--sds-err-subtle, #fbe3e5);
        border-color: color-mix(in srgb, var(--sds-err, #be2633) 45%, var(--sds-border, #b3c2d1));
      }

      :host([bracketed]) .badge {
        background: transparent;
        border-color: transparent;
        padding: 0 0.1rem;
      }

      .bracket {
        color: var(--sds-border-strong, #6b7f94);
        user-select: none;
      }
    `,
  ];

  constructor() {
    super();
    /** @type {'neutral' | 'accent' | 'ok' | 'warn' | 'err'} */
    this.tone = 'neutral';
    /** @type {boolean} */
    this.dot = false;
    /** @type {boolean} */
    this.bracketed = false;
  }

  render() {
    const ledTone = this.tone === 'neutral' ? 'idle' : this.tone;
    return html`
      <span class="badge" part="badge">
        ${this.bracketed ? html`<span class="bracket" aria-hidden="true">[</span>` : nothing}
        ${this.dot ? html`<span class="led" data-tone=${ledTone} aria-hidden="true"></span>` : nothing}
        <slot></slot>
        ${this.bracketed ? html`<span class="bracket" aria-hidden="true">]</span>` : nothing}
      </span>
    `;
  }
}

defineElement('sds-badge', SdsBadge);
