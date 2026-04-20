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

export const STEPPER_ORIENTATIONS = [
  'horizontal',
  'vertical',
] as const satisfies readonly string[];

export const STEPPER_SIZES = [
  's',
  'm',
  'l',
] as const satisfies readonly string[];

export const STEPPER_MARKER_SHAPES = [
  'circle',
  'pill',
  'square',
] as const satisfies readonly string[];

export type StepperOrientation = (typeof STEPPER_ORIENTATIONS)[number];
export type StepperSize = (typeof STEPPER_SIZES)[number];
export type StepperMarkerShape = (typeof STEPPER_MARKER_SHAPES)[number];

export type StepperStepState = 'complete' | 'current' | 'upcoming';
