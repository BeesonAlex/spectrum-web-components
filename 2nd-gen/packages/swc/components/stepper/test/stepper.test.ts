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
import { html } from 'lit';
import { expect } from '@storybook/test';
import type { Meta, StoryObj as Story } from '@storybook/web-components';

import { Stepper } from '@adobe/spectrum-wc/stepper';

import '@adobe/spectrum-wc/stepper';

import { getComponent, getComponents } from '../../../utils/test-utils.js';
import { meta } from '../stories/stepper.stories.js';
import {
  CurrentStepStates,
  Orientations,
  Overview,
  StepCounts,
} from '../stories/stepper.stories.js';

// This file defines dev-only test stories that reuse the main story metadata.
export default {
  ...meta,
  title: 'Stepper/Tests',
  parameters: {
    ...meta.parameters,
    docs: { disable: true, page: null },
  },
  tags: ['!autodocs', 'dev'],
} as Meta;

// ──────────────────────────────────────────────────────────────
// TEST: Defaults
// ──────────────────────────────────────────────────────────────

export const OverviewTest: Story = {
  ...Overview,
  play: async ({ canvasElement, step }) => {
    const stepper = await getComponent<Stepper>(canvasElement, 'swc-stepper');

    await step(
      'renders expected defaults and accessible host attributes',
      async () => {
        expect(stepper.currentStep).toBe(2);
        expect(stepper.totalSteps).toBe(4);
        expect(stepper.orientation).toBe('horizontal');
        expect(stepper.getAttribute('role')).toBe('list');
        expect(stepper.getAttribute('aria-label')).toBe('Checkout progress');
        expect(stepper.hasAttribute('aria-orientation')).toBe(false);
      }
    );
  },
};

// ──────────────────────────────────────────────────────────────
// TEST: Properties / Attributes
// ──────────────────────────────────────────────────────────────

export const PropertyReflectionTest: Story = {
  ...Overview,
  play: async ({ canvasElement, step }) => {
    const stepper = await getComponent<Stepper>(canvasElement, 'swc-stepper');

    await step('reflects current-step and total-steps mutations', async () => {
      stepper.currentStep = 3;
      stepper.totalSteps = 5;
      await stepper.updateComplete;

      expect(stepper.getAttribute('current-step')).toBe('3');
      expect(stepper.getAttribute('total-steps')).toBe('5');
    });

    await step(
      'applies vertical orientation attributes and classes',
      async () => {
        stepper.orientation = 'vertical';
        await stepper.updateComplete;

        expect(stepper.getAttribute('aria-orientation')).toBe('vertical');
        const list = stepper.shadowRoot?.querySelector('.swc-Stepper');
        expect(list?.classList.contains('swc-Stepper--vertical')).toBe(true);
      }
    );
  },
};

export const RoleOverrideTest: Story = {
  render: () => html`
    <swc-stepper role="navigation" label="Deployment wizard"></swc-stepper>
  `,
  play: async ({ canvasElement, step }) => {
    const stepper = await getComponent<Stepper>(canvasElement, 'swc-stepper');

    await step('preserves user-supplied role', async () => {
      expect(stepper.getAttribute('role')).toBe('navigation');
    });
  },
};

export const ClampingTest: Story = {
  render: () => html`
    <swc-stepper></swc-stepper>
  `,
  play: async ({ canvasElement, step }) => {
    const stepper = await getComponent<Stepper>(canvasElement, 'swc-stepper');

    await step('clamps invalid values to minimum valid range', async () => {
      stepper.totalSteps = 0;
      stepper.currentStep = 99;
      await stepper.updateComplete;

      expect(stepper.totalSteps).toBe(1);
      expect(stepper.currentStep).toBe(1);
      expect(stepper.getAttribute('total-steps')).toBe('1');
      expect(stepper.getAttribute('current-step')).toBe('1');
    });
  },
};

// ──────────────────────────────────────────────────────────────
// TEST: Variants / States
// ──────────────────────────────────────────────────────────────

export const StatesTest: Story = {
  ...CurrentStepStates,
  play: async ({ canvasElement, step }) => {
    const steppers = await getComponents<Stepper>(canvasElement, 'swc-stepper');

    await step(
      'renders expected complete/current/upcoming distributions by current step',
      async () => {
        const stateCounts = steppers.map((stepper) => {
          return {
            complete:
              stepper.shadowRoot?.querySelectorAll(
                '.swc-Stepper-step--complete'
              ).length ?? 0,
            current:
              stepper.shadowRoot?.querySelectorAll('.swc-Stepper-step--current')
                .length ?? 0,
            upcoming:
              stepper.shadowRoot?.querySelectorAll(
                '.swc-Stepper-step--upcoming'
              ).length ?? 0,
          };
        });

        expect(stateCounts).toEqual([
          { complete: 0, current: 1, upcoming: 3 },
          { complete: 1, current: 1, upcoming: 2 },
          { complete: 3, current: 1, upcoming: 0 },
        ]);
      }
    );
  },
};

export const VariableStepCountsTest: Story = {
  ...StepCounts,
  play: async ({ canvasElement, step }) => {
    const steppers = await getComponents<Stepper>(canvasElement, 'swc-stepper');

    await step(
      'renders the expected number of step items per configuration',
      async () => {
        const counts = steppers.map(
          (stepper) =>
            stepper.shadowRoot?.querySelectorAll('.swc-Stepper-step').length ??
            0
        );
        expect(counts).toEqual([3, 5]);
      }
    );
  },
};

export const OrientationTest: Story = {
  ...Orientations,
  play: async ({ canvasElement, step }) => {
    const steppers = await getComponents<Stepper>(canvasElement, 'swc-stepper');

    await step(
      'renders both horizontal and vertical configurations',
      async () => {
        expect(steppers[0]?.orientation).toBe('horizontal');
        expect(steppers[0]?.hasAttribute('aria-orientation')).toBe(false);
        expect(steppers[1]?.orientation).toBe('vertical');
        expect(steppers[1]?.getAttribute('aria-orientation')).toBe('vertical');
      }
    );
  },
};

export const VisualCustomizationTest: Story = {
  render: () => html`
    <swc-stepper
      label="Deployment flow"
      total-steps="4"
      current-step="3"
      step-labels="Build|Test|Deploy|Monitor"
      size="l"
      marker-shape="square"
      hide-labels
      hide-connectors
      completed-icon="done"
    ></swc-stepper>
  `,
  play: async ({ canvasElement, step }) => {
    const stepper = await getComponent<Stepper>(canvasElement, 'swc-stepper');

    await step('reflects marker-shape and size attributes', async () => {
      expect(stepper.getAttribute('marker-shape')).toBe('square');
      expect(stepper.getAttribute('size')).toBe('l');
    });

    await step(
      'applies visual customization attributes and rendering behavior',
      async () => {
        const root = stepper.shadowRoot?.querySelector('.swc-Stepper');
        expect(root?.classList.contains('swc-Stepper--sizeL')).toBe(true);
        expect(root?.classList.contains('swc-Stepper--shapeSquare')).toBe(true);
        expect(root?.classList.contains('swc-Stepper--hide-labels')).toBe(true);
        expect(root?.classList.contains('swc-Stepper--hide-connectors')).toBe(
          true
        );

        const completedMarker = stepper.shadowRoot?.querySelector(
          '.swc-Stepper-step--complete .swc-Stepper-marker'
        );
        expect(completedMarker?.textContent?.trim()).toBe('done');

        const labels = stepper.shadowRoot?.querySelectorAll(
          '.swc-Stepper-step-label'
        );
        expect(labels?.length).toBe(0);

        const connectors = stepper.shadowRoot?.querySelectorAll(
          '.swc-Stepper-connector'
        );
        expect(connectors?.length).toBe(0);
      }
    );
  },
};
