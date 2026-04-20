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
import { classMap } from 'lit/directives/class-map.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { repeat } from 'lit/directives/repeat.js';

import { StepperBase } from '@spectrum-web-components/core/components/stepper';

import styles from './stepper.css';

/**
 * A stepper displays progress through a multi-step workflow such as a setup or checkout wizard.
 *
 * @element swc-stepper
 * @status preview
 * @since 0.0.1
 *
 * @property {number} currentStep - The active step index (1-based).
 * @property {number} totalSteps - The total number of steps.
 * @property {string} orientation - Layout direction: horizontal or vertical.
 * @property {string} label - Accessible label describing the workflow.
 * @property {string} stepLabels - Optional `|`-separated labels for each step.
 */
export class Stepper extends StepperBase {
  // ──────────────────────────────
  //     RENDERING & STYLING
  // ──────────────────────────────

  public static override get styles(): CSSResultArray {
    return [styles];
  }

  protected override render(): TemplateResult {
    const count = this.normalizedTotalSteps;
    const stepNumbers = Array.from({ length: count }, (_, index) => index + 1);
    const markerShapeClass = `swc-Stepper--shape${this.markerShape.slice(0, 1).toUpperCase()}${this.markerShape.slice(1)}`;

    return html`
      <ol
        class=${classMap({
          ['swc-Stepper']: true,
          ['swc-Stepper--vertical']: this.orientation === 'vertical',
          ['swc-Stepper--horizontal']: this.orientation === 'horizontal',
          [`swc-Stepper--size${this.size.toUpperCase()}`]: this.size != null,
          [markerShapeClass]: this.markerShape != null,
          ['swc-Stepper--hide-labels']: this.hideLabels,
          ['swc-Stepper--hide-connectors']: this.hideConnectors,
        })}
      >
        ${repeat(
          stepNumbers,
          (step) => step,
          (step) => {
            const state = this.getStepState(step);
            return html`
              <li
                class=${classMap({
                  ['swc-Stepper-step']: true,
                  [`swc-Stepper-step--${state}`]: true,
                })}
                role="listitem"
                aria-current=${ifDefined(
                  state === 'current' ? ('step' as const) : undefined
                )}
              >
                <span class="swc-Stepper-marker" aria-hidden="true">
                  ${state === 'complete' ? this.completedIcon : step}
                </span>
                ${this.hideLabels
                  ? null
                  : html`
                      <span class="swc-Stepper-step-label">
                        ${this.getStepLabel(step)}
                      </span>
                    `}
                ${step < count && !this.hideConnectors
                  ? html`
                      <span
                        class="swc-Stepper-connector"
                        aria-hidden="true"
                      ></span>
                    `
                  : null}
              </li>
            `;
          }
        )}
      </ol>
    `;
  }
}
