// @ts-check
import { css } from 'lit';

/**
 * Shared Shadow DOM baseline styles for all <sds-*> components.
 * Ensures border-box sizing, hidden attribute behavior, and consistent focus rings.
 */
export const sdsSharedStyles = css`
  :host {
    box-sizing: border-box;
    font-family: var(--sds-font-sans, system-ui, sans-serif);
    color: var(--sds-text, #131d27);
  }

  :host([hidden]) {
    display: none !important;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :focus-visible {
    outline: var(--sds-focus-outline, 2px dotted var(--sds-accent, #0f5ea8));
    outline-offset: var(--sds-focus-offset, 2px);
  }
`;

/**
 * Shared status LED indicator styles used by panels, badges, and nav bars.
 */
export const sdsLedStyles = css`
  .led {
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 999px;
    flex-shrink: 0;
    background: var(--sds-text-muted, #4a5d70);
  }
  .led[data-tone='ok'] {
    background: var(--sds-ok, #137a55);
  }
  .led[data-tone='warn'] {
    background: var(--sds-warn, #a86008);
  }
  .led[data-tone='err'] {
    background: var(--sds-err, #be2633);
  }
  .led[data-tone='accent'] {
    background: var(--sds-accent, #0f5ea8);
  }
`;

/**
 * Safely registers a custom element without throwing on duplicate imports.
 * @param {string} tagName
 * @param {CustomElementConstructor} ctor
 */
export function defineElement(tagName, ctor) {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, ctor);
  }
}
