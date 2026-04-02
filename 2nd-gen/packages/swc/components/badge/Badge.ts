/**
 * Copyright 2026 Adobe. All rights reserved.
 * This file is licensed to you under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License. You may obtain a copy
 * of the License at http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software distributed under
 * the License is distributed on an "AS IS" BASIS, WITHOUT WARRANTIES OR REPRESENTATIONS
 * OF ANY KIND, either express or implied. See the License for the specific language
 * governing permissions and limitations under the License.
 */

import { CSSResultArray, html, TemplateResult } from 'lit';
import { property } from 'lit/decorators.js';
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { when } from 'lit/directives/when.js';

import {
  BADGE_VALID_SIZES,
  BADGE_VARIANTS,
  BADGE_VARIANTS_COLOR,
  BadgeBase,
  type BadgeVariant,
} from '@spectrum-web-components/core/components/badge';

import styles from './badge.css';

/**
 * Public API for `<swc-badge>` (attributes / properties).
 *
 * | Prop / attribute | Type | Default | Purpose |
 * | --- | --- | --- | --- |
 * | `variant` | `BadgeVariant` | `'informative'` | Semantic meaning (`positive`, `negative`, `notice`, …) or non-semantic color. |
 * | `size` | `'s' \| 'm' \| 'l' \| 'xl'` | `'m'` | Visual scale of the badge. |
 * | `subtle` | `boolean` | `false` | Softer background fill. |
 * | `outline` | `boolean` | `false` | Bordered style (semantic variants only). |
 * | `fixed` | `FixedValues` | — | Which corner radii are flattened when visually “attached” to an edge. |
 * | `dot` | `boolean` | `false` | Leading status dot (decorative; paired text or `aria-label` should convey meaning). |
 * | `count` | `number` | — | Numeric label; when set, replaces default slot text for the count display. |
 * | `count-max` / `countMax` | `number` | `99` | Values above this render as `{countMax}+`. |
 * | `dismissible` | `boolean` | `false` | Shows a dismiss control; listen for `swc-dismiss` to remove or update state. |
 * | `dismiss-label` / `dismissLabel` | `string` | `'Dismiss'` | Accessible name for the dismiss control. |
 * | `aria-label` | `string` | — | Name when the badge is icon-only, dot-only, or count-only. |
 *
 * Slots: default (label text), `icon` (leading icon). Events: `swc-dismiss` (bubbles, composed) when the dismiss control is activated.
 *
 * @element swc-badge
 * @status preview
 * @since 0.0.1
 *
 * @example
 * <swc-badge variant="positive">New</swc-badge>
 *
 * @example
 * <swc-badge variant="neutral" fixed="fill">
 *   <sp-icon-checkmark slot="icon"></sp-icon-checkmark>
 *   Verified
 * </swc-badge>
 *
 * @example
 * <swc-badge variant="negative" dot>Error</swc-badge>
 *
 * @example
 * <swc-badge variant="informative" count="12"></swc-badge>
 *
 * @example Dismissible — listen for the `swc-dismiss` event on the host to remove or update state.
 */
export class Badge extends BadgeBase {
  // ────────────────────
  //     API OVERRIDES
  // ────────────────────

  /**
   * @internal
   */
  static override readonly VARIANTS_COLOR = BADGE_VARIANTS_COLOR;

  /**
   * @internal
   */
  static override readonly VARIANTS = BADGE_VARIANTS;

  /**
   * @internal
   */
  static override readonly VALID_SIZES = BADGE_VALID_SIZES;

  /**
   * The variant of the badge.
   */
  @property({ type: String, reflect: true })
  public override variant: BadgeVariant = 'informative';

  // ───────────────────
  //     API ADDITIONS
  // ───────────────────

  /**
   * Whether the badge is subtle.
   *
   * @todo This can be moved to the base class once we are no longer maintaining 1st-gen.
   */
  @property({ type: Boolean, reflect: true })
  public subtle: boolean = false;

  /**
   * Whether the badge is outlined.
   *
   * Can only be used with semantic variants.
   *
   * @todo This can be moved to the base class once we are no longer maintaining 1st-gen.
   */
  @property({ type: Boolean, reflect: true })
  public outline: boolean = false;

  /**
   * Shows a leading status dot before optional icon and label content.
   */
  @property({ type: Boolean, reflect: true })
  public dot: boolean = false;

  /**
   * When set, the badge shows this number instead of default slot text (notification-style counts).
   */
  @property({ type: Number, reflect: true })
  public count?: number;

  /**
   * Values of `count` greater than this render as `{countMax}+`.
   */
  @property({ type: Number, reflect: true, attribute: 'count-max' })
  public countMax: number = 99;

  /**
   * When true, a dismiss control is shown; parent code should handle removal or updates on `swc-dismiss`.
   */
  @property({ type: Boolean, reflect: true })
  public dismissible: boolean = false;

  /**
   * Accessible name for the dismiss control.
   */
  @property({ type: String, reflect: true, attribute: 'dismiss-label' })
  public dismissLabel: string = 'Dismiss';

  // ──────────────────────────────
  //     RENDERING & STYLING
  // ──────────────────────────────

  public static override get styles(): CSSResultArray {
    return [styles];
  }

  /**
   * Visible string for the numeric display when `count` is set.
   */
  protected get countDisplayText(): string {
    if (this.count === undefined) {
      return '';
    }
    const n = this.count;
    if (n > this.countMax) {
      return `${this.countMax}+`;
    }
    return String(n);
  }

  /**
   * @internal
   */
  protected get semanticForA11y(): boolean {
    const ctor = this.constructor as typeof Badge;
    return (ctor.VARIANTS_SEMANTIC as readonly string[]).includes(
      this.variant
    );
  }

  protected override render(): TemplateResult {
    const rootRole = this.dismissible ? ('group' as const) : undefined;
    const rootAriaLabel =
      rootRole && this.semanticForA11y ? 'Status' : undefined;

    return html`
      <div
        class=${classMap({
          ['swc-Badge']: true,
          [`swc-Badge--${this.variant}`]: typeof this.variant !== 'undefined',
          [`swc-Badge--subtle`]: this.subtle,
          [`swc-Badge--outline`]: this.outline,
          [`swc-Badge--fixed-${this.fixed}`]: typeof this.fixed !== 'undefined',
          ['swc-Badge--has-dot']: this.dot,
          ['swc-Badge--dismissible']: this.dismissible,
        })}
        role=${ifDefined(rootRole)}
        aria-label=${ifDefined(rootAriaLabel)}
      >
        ${when(
          this.dot,
          () =>
            html`<span class="swc-Badge-dot" aria-hidden="true"></span>`
        )}
        ${when(
          this.hasIcon,
          () => html`
            <div
              class=${classMap({
                [`swc-Badge-icon`]: true,
              })}
            >
              <slot name="icon"></slot>
            </div>
          `
        )}
        <div class="swc-Badge-label">
          ${this.count !== undefined
            ? this.countDisplayText
            : html`<slot></slot>`}
        </div>
        ${when(
          this.dismissible,
          () => html`
            <button
              class="swc-Badge-dismiss"
              type="button"
              aria-label=${this.dismissLabel}
              @click=${this.handleDismissClick}
            >
              <span class="swc-Badge-dismiss-icon" aria-hidden="true">×</span>
            </button>
          `
        )}
      </div>
    `;
  }

  private handleDismissClick(): void {
    this.dispatchEvent(
      new CustomEvent('swc-dismiss', {
        bubbles: true,
        composed: true,
      })
    );
  }
}
