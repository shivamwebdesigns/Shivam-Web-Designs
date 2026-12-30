# Design System

The live implementation is the source of truth: [`app/globals.css`](../app/globals.css), [`tailwind.config.ts`](../tailwind.config.ts), and the route components.

## Direction

- Editorial, monochrome, and high-contrast; use spatial and 3D effects only when they support the content.
- Prefer black, charcoal, white, and neutral grey. Use color sparingly for state or established content such as review stars.
- Do not add decorative gradients, fake metrics, or motion that blocks reading or navigation.

## Color and layout tokens

The shared theme defines:

- Backgrounds: `#000000`, `#080808`, `#111111`, `#1C1C1C`.
- Text and neutral surfaces: `#FFFFFF`, `#F5F5F5`, `#D0D0D0`, `#777777`.
- Hairline borders: translucent white, normally 10% opacity; stronger hover borders are defined in Tailwind.
- Semantic accents: apply only where the current component uses them for status, validation, or established review UI. Avoid introducing a new global accent without updating the tokens.

Spacing tokens in `app/globals.css` use a 4px base scale from 4px through 64px. Fluid section padding, container gutters, and grid gaps are also defined there.

## Typography

The application uses the configured Inter sans and JetBrains Mono families through Next.js font loading, with system fallbacks. Keep heading and paragraph widths readable, use sentence-case copy, and avoid relying on uppercase labels for hierarchy.

Global heading sizes are fluid `clamp()` values. Route-specific Tailwind classes may refine the scale but should preserve readable line length and responsive wrapping.

## Components and motion

- Use semantic links for navigation and buttons for actions.
- Use shared focus styles and visible keyboard focus.
- Aim for 44px minimum touch height for interactive controls.
- Keep transitions brief and limited to properties that do not cause layout shifts.
- `prefers-reduced-motion` must disable or simplify decorative motion and scroll effects.
- Touch devices retain native scrolling; desktop smooth scrolling must not interfere with drawers or keyboard access.
- Loading, empty, error, and success states must accurately represent the underlying operation.

## Responsive and accessible behavior

- Use mobile-first Tailwind breakpoints and fluid sizing.
- Verify no document-level horizontal overflow at 320px and larger representative widths.
- Avoid hover-only controls and maintain usable text and controls in portrait and landscape.
- Use heading hierarchy, landmarks, labels, alt text, contrast, and target sizes that support keyboard and assistive technology.

## Standalone business card

`/businesscard` is a separate experience with its own 3D materials and controls. Keep its design and behavior isolated from shared changes unless compatibility is explicitly tested.
