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
import type { Meta, StoryObj as Story } from '@storybook/web-components';
import { getStorybookHelpers } from '@wc-toolkit/storybook-helpers';

import { Stepper } from '@adobe/spectrum-wc/stepper';

import '@adobe/spectrum-wc/stepper';

import {
  STEPPER_ORIENTATIONS,
  type StepperOrientation,
} from '../../../../core/components/stepper/Stepper.types.js';

// ────────────────
// METADATA
// ────────────────

const { args, argTypes, template } = getStorybookHelpers('swc-stepper');

argTypes['current-step'] = {
  ...argTypes['current-step'],
  control: { type: 'number', min: 1, max: 10, step: 1 },
};

argTypes['total-steps'] = {
  ...argTypes['total-steps'],
  control: { type: 'number', min: 1, max: 10, step: 1 },
};

argTypes.orientation = {
  ...argTypes.orientation,
  control: { type: 'select' },
  options: Stepper.ORIENTATIONS,
};

/**
 * A stepper is a visual progress indicator for multi-step flows such as wizards, checkouts, and setup sequences.
 * It communicates where a user is in the process, what has already been completed, and what remains.
 */
export const meta: Meta = {
  title: 'Stepper',
  component: 'swc-stepper',
  args,
  argTypes,
  render: (args) => template(args),
  parameters: {
    docs: {
      subtitle: `Progress indicator for multi-step wizard flows.`,
    },
    flexLayout: 'row-wrap',
  },
  tags: ['migrated'],
};

export default {
  ...meta,
  title: 'Stepper',
  excludeStories: ['meta'],
} as Meta;

// ────────────────────
// HELPERS
// ────────────────────

const orientationLabels = {
  horizontal: 'Horizontal flow',
  vertical: 'Vertical flow',
} as const satisfies Record<StepperOrientation, string>;

// ────────────────────
// AUTODOCS STORY
// ────────────────────

export const Playground: Story = {
  args: {
    label: 'Checkout progress',
    'total-steps': 4,
    'current-step': 2,
    orientation: 'horizontal',
    'step-labels': 'Shipping|Billing|Review|Complete',
  },
  tags: ['autodocs', 'dev'],
};

// ──────────────────────────
// OVERVIEW STORIES
// ──────────────────────────

export const Overview: Story = {
  args: {
    label: 'Checkout progress',
    'total-steps': 4,
    'current-step': 2,
    orientation: 'horizontal',
    'step-labels': 'Shipping|Billing|Review|Complete',
  },
  tags: ['overview'],
};

// ──────────────────────────
// ANATOMY STORIES
// ──────────────────────────

/**
 * A stepper consists of:
 *
 * 1. **Step marker** - Numbered (or completed) indicator for each step.
 * 2. **Step label** - Human-readable description of each step.
 * 3. **Connector** - Visual line between neighboring steps.
 *
 * ### Content
 *
 * - **`step-labels`**: Optional `|`-separated label list. Missing labels fall back to `Step N`.
 */
export const Anatomy: Story = {
  render: (args) => html`
    ${template({ ...args, 'total-steps': 4, 'current-step': 1 })}
  `,
  args: {
    label: 'Wizard progress',
    'step-labels': 'Account|Profile|Preferences|Confirm',
  },
  tags: ['anatomy'],
};

// ──────────────────────────
// OPTIONS STORIES
// ──────────────────────────

/**
 * Orientation controls whether the step flow is displayed left-to-right or top-to-bottom.
 */
export const Orientations: Story = {
  render: (args) => html`
    ${STEPPER_ORIENTATIONS.map((orientation) =>
      template({
        ...args,
        orientation,
        label: orientationLabels[orientation],
      })
    )}
  `,
  args: {
    'total-steps': 4,
    'current-step': 2,
    'step-labels': 'Account|Profile|Preferences|Confirm',
  },
  parameters: {
    'section-order': 1,
  },
  tags: ['options'],
};

/**
 * Stepper supports variable step counts for short and long wizard workflows.
 */
export const StepCounts: Story = {
  render: (args) => html`
    ${template({
      ...args,
      label: 'Three-step flow',
      'total-steps': 3,
      'current-step': 2,
      'step-labels': 'Account|Profile|Confirm',
    })}
    ${template({
      ...args,
      label: 'Five-step flow',
      'total-steps': 5,
      'current-step': 3,
      'step-labels': 'Plan|Team|Billing|Review|Launch',
    })}
  `,
  parameters: {
    'section-order': 2,
  },
  tags: ['options'],
};

// ──────────────────────────
// STATES STORIES
// ──────────────────────────

/**
 * The current step determines which steps are complete, active, and upcoming.
 */
export const CurrentStepStates: Story = {
  render: (args) => html`
    ${template({ ...args, 'current-step': 1 })}
    ${template({ ...args, 'current-step': 2 })}
    ${template({ ...args, 'current-step': 4 })}
  `,
  args: {
    'total-steps': 4,
    label: 'Signup progress',
    'step-labels': 'Account|Profile|Preferences|Done',
  },
  tags: ['states'],
};

// ──────────────────────────────
// BEHAVIORS STORIES
// ──────────────────────────────

/**
 * When fewer `step-labels` are provided than `total-steps`, missing labels automatically fall back to `Step N`.
 */
export const LabelFallbacks: Story = {
  args: {
    label: 'Import wizard',
    'total-steps': 4,
    'current-step': 2,
    'step-labels': 'Source|Mapping',
  },
  tags: ['behaviors'],
};

// ────────────────────────────────
// ACCESSIBILITY STORIES
// ────────────────────────────────

/**
 * ### Features
 *
 * The `<swc-stepper>` element implements several accessibility features:
 *
 * #### ARIA implementation
 *
 * 1. **List semantics**: Host uses `role="list"` and each step uses `role="listitem"`.
 * 2. **Current step**: Active step exposes `aria-current="step"`.
 * 3. **Labeling**: Host uses the `label` property as `aria-label`.
 * 4. **Orientation**: Vertical mode sets `aria-orientation="vertical"`.
 *
 * ### Best practices
 *
 * - Provide a descriptive `label` that identifies the workflow.
 * - Keep step names concise and task-oriented.
 * - Use predictable step order and avoid skipping required steps.
 * - Ensure each step has unique text so assistive technologies can distinguish them.
 */
export const Accessibility: Story = {
  args: {
    label: 'Account setup wizard progress',
    'total-steps': 4,
    'current-step': 3,
    'step-labels': 'Account|Profile|Security|Complete',
  },
  tags: ['a11y'],
};
