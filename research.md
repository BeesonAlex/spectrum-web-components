# Stepper/wizard component research

## Scope reviewed

- Existing 2nd-gen component architecture under `2nd-gen/packages/core/components/*` and `2nd-gen/packages/swc/components/*`.
- Storybook story conventions in existing stories, especially:
  - `badge.stories.ts`
  - `progress-circle.stories.ts`
  - `status-light.stories.ts`
  - `divider.stories.ts`
- Story-driven test conventions in `2nd-gen/packages/swc/components/*/test/*.test.ts`.
- Build/export wiring in:
  - `2nd-gen/packages/swc/vite.config.ts`
  - `2nd-gen/packages/core/vite.config.js`
  - `2nd-gen/packages/core/package.json`

## Key architecture findings

1. New components are split into:
   - Core package:
     - `Component.types.ts` (constants + exported types)
     - `Component.base.ts` (framework-agnostic behavior + API contracts)
     - `index.ts` (exports base/types)
   - SWC package:
     - `Component.ts` (rendering implementation + swc-specific overrides)
     - `component.css` (visual styles and tokens)
     - `index.ts` (custom element registration via `defineElement`)
     - `stories/component.stories.ts` (Storybook docs + demos)
     - `test/component.test.ts` (Storybook play-function tests)

2. Core package export wiring requirement:
   - `2nd-gen/packages/core/package.json` has explicit `exports` and `typesVersions` entries per component.
   - New core component must be added there, otherwise imports like `@spectrum-web-components/core/components/<name>` fail.

3. SWC package build wiring:
   - `2nd-gen/packages/swc/vite.config.ts` auto-discovers entries from `components/*/index.ts`.
   - No manual package export edit is required for SWC components.

4. Story format constraints for `2nd-gen/packages/swc/components/*/stories/*.stories.ts`:
   - Must include section separators and expected section ordering.
   - Must include `meta` with `title`, `component`, `args`, `argTypes`, `render`, and `tags: ['migrated']`.
   - Stories must use required tags (`overview`, `anatomy`, `options`, `states`, `behaviors`, `a11y` as applicable).
   - In custom `render`, args should be spread into template calls to preserve Storybook controls.

5. Test strategy used in repo:
   - Component tests are Storybook stories with `play` assertions.
   - Typical checks include:
     - default values
     - property/attribute reflection
     - state-specific behavior
     - accessibility-relevant behavior
     - warnings in debug mode when applicable (via `withWarningSpy`)

## Existing behavior patterns relevant to stepper/wizard

- Base classes commonly set ARIA roles in lifecycle hooks.
- `updated()` is used for post-render ARIA synchronization.
- Runtime defensive logic typically validates values (or warns in debug mode).
- SWC render classes use BEM-like classnames (`swc-Component`, modifiers).
- CSS uses token functions and keeps `@media (forced-colors: active)` near the bottom.

## Gaps observed

- There is currently no 2nd-gen `stepper` or `wizard` component in core or swc packages.
- No existing 1st-gen `stepper` package was found in this repo workspace.

## Proposed component shape

Implement `swc-stepper` as a compact wizard-progress indicator with:

- `total-steps` (`number`, default `4`)
- `current-step` (`number`, default `1`)
- `orientation` (`'horizontal' | 'vertical'`, default `'horizontal'`)
- `label` (`string`, default `'Wizard progress'`)

Rendering behavior:

- Renders step markers from 1..`totalSteps`.
- Steps before current are "complete", current is "current", after are "upcoming".
- Shows optional step labels when slotted labels are present (fallback to `Step N`).

Accessibility behavior:

- Host role `list` (unless user supplies custom role).
- Each step item role `listitem`.
- Current step gets `aria-current="step"`.
- Host gets `aria-label` from `label`.
- `aria-orientation="vertical"` only when vertical.

Validation behavior:

- Clamp `currentStep` into `[1, totalSteps]`.
- Clamp `totalSteps` to minimum `1`.

## Testing success state

A skeptical reviewer should be convinced by all of the following:

1. A new `swc-stepper` story page exists with full docs sections and interactive controls.
2. Story tests prove:
   - defaults render correctly
   - attribute/property reflection works
   - state classing for complete/current/upcoming works
   - ARIA state (`role`, `aria-label`, `aria-current`, orientation) is correct
3. Targeted test command passes for the new component tests.
4. Manual Storybook demo video shows:
   - default wizard stepper
   - at least one state transition (`current-step` changed)
   - at least one alternate layout (`vertical` or different step count)

## Test plan before implementation

1. Add story-based test file first (RED), asserting expected stepper behavior.
2. Run targeted test command and confirm it fails for expected reasons.
3. Implement core + swc component + styles + stories.
4. Re-run targeted tests (GREEN), then run lint/build checks scoped to 2nd-gen.
5. Launch Storybook and record a short manual walkthrough video proving the component behavior.
