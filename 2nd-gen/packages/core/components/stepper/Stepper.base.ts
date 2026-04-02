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
import { PropertyValues } from 'lit';
import { property } from 'lit/decorators.js';

import { SpectrumElement } from '@spectrum-web-components/core/element/index.js';

import {
  STEPPER_ORIENTATIONS,
  type StepperOrientation,
  type StepperStepState,
} from './Stepper.types.js';

/**
 * A stepper communicates progress through a multi-step wizard flow.
 *
 * @attribute {number} current-step - The currently active step (1-based index).
 * @attribute {number} total-steps - Total number of steps in the flow.
 * @attribute {StepperOrientation} orientation - Layout orientation of the stepper.
 * @attribute {string} label - Accessible label for the full workflow.
 * @attribute {string} step-labels - Optional `|`-separated labels for each step.
 */
export abstract class StepperBase extends SpectrumElement {
  // ──────────────────
  // SHARED API
  // ──────────────────

  /**
   * @internal
   */
  static readonly ORIENTATIONS: readonly string[] = STEPPER_ORIENTATIONS;

  /**
   * Total number of steps in the workflow.
   */
  @property({ type: Number, reflect: true, attribute: 'total-steps' })
  public get totalSteps(): number {
    return this._totalSteps;
  }

  public set totalSteps(value: number) {
    const normalized = Math.max(1, Math.floor(Number(value) || 1));
    if (this._totalSteps === normalized) {
      return;
    }
    const oldTotal = this._totalSteps;
    this._totalSteps = normalized;
    this.requestUpdate('totalSteps', oldTotal);

    if (this._currentStep > normalized) {
      const oldCurrent = this._currentStep;
      this._currentStep = normalized;
      this.requestUpdate('currentStep', oldCurrent);
    }
  }

  /**
   * Current active step (1-based index).
   */
  @property({ type: Number, reflect: true, attribute: 'current-step' })
  public get currentStep(): number {
    return this._currentStep;
  }

  public set currentStep(value: number) {
    const normalized = Math.min(
      this.totalSteps,
      Math.max(1, Math.floor(Number(value) || 1))
    );
    if (this._currentStep === normalized) {
      return;
    }
    const oldCurrent = this._currentStep;
    this._currentStep = normalized;
    this.requestUpdate('currentStep', oldCurrent);
  }

  /**
   * Layout orientation of the stepper.
   */
  @property({ type: String, reflect: true })
  public get orientation(): StepperOrientation {
    return this._orientation;
  }

  public set orientation(value: StepperOrientation) {
    const orientations = (this.constructor as typeof StepperBase).ORIENTATIONS;
    const normalized = orientations.includes(value)
      ? value
      : ('horizontal' as const);
    if (this._orientation === normalized) {
      return;
    }
    const oldOrientation = this._orientation;
    this._orientation = normalized;
    this.requestUpdate('orientation', oldOrientation);
  }

  /**
   * Accessible name for the workflow represented by the stepper.
   */
  @property({ type: String })
  public label = 'Wizard progress';

  /**
   * Optional pipe-separated labels for steps.
   *
   * Example: `Account|Profile|Review|Complete`
   */
  @property({ type: String, attribute: 'step-labels' })
  public stepLabels = '';

  private _totalSteps = 4;

  private _currentStep = 1;

  private _orientation: StepperOrientation = 'horizontal';

  // ──────────────────────
  // IMPLEMENTATION
  // ──────────────────────

  /**
   * @internal
   */
  protected get normalizedTotalSteps(): number {
    return Math.max(1, Math.floor(this.totalSteps || 1));
  }

  /**
   * @internal
   */
  protected get normalizedCurrentStep(): number {
    return Math.min(
      this.normalizedTotalSteps,
      Math.max(1, Math.floor(this.currentStep || 1))
    );
  }

  /**
   * @internal
   */
  protected get parsedStepLabels(): string[] {
    const labels = this.stepLabels
      .split('|')
      .map((part) => part.trim())
      .filter(Boolean);
    return labels;
  }

  /**
   * @internal
   */
  protected getStepLabel(step: number): string {
    return this.parsedStepLabels[step - 1] ?? `Step ${step}`;
  }

  /**
   * @internal
   */
  protected getStepState(step: number): StepperStepState {
    if (step < this.normalizedCurrentStep) {
      return 'complete';
    }
    if (step === this.normalizedCurrentStep) {
      return 'current';
    }
    return 'upcoming';
  }

  protected override firstUpdated(changed: PropertyValues<this>): void {
    super.firstUpdated(changed);
    if (!this.hasAttribute('role')) {
      this.setAttribute('role', 'list');
    }
  }

  protected override updated(changed: PropertyValues<this>): void {
    super.updated(changed);

    if (changed.has('label')) {
      if (this.label.length) {
        this.setAttribute('aria-label', this.label);
      } else if (changed.get('label') === this.getAttribute('aria-label')) {
        this.removeAttribute('aria-label');
      }
    }

    if (changed.has('orientation')) {
      if (this.orientation === 'vertical') {
        this.setAttribute('aria-orientation', 'vertical');
      } else {
        this.removeAttribute('aria-orientation');
      }
    }
  }
}
