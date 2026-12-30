# Frontend Specification

The implementation is the source of truth. This document records shared behavior, not fixed pixel measurements for every route.

## Technology and boundaries

- Primary UI: Next.js App Router, React, TypeScript, and Tailwind CSS.
- Shared UI lives in `components/`; application routes live in `app/`.
- The `/businesscard` experience is a standalone static card implementation and should be changed independently from React components unless a shared asset or route is involved.
- Package, founder, and site content should come from the corresponding `data/` modules instead of being duplicated.

## Visual system

- Use the existing monochrome palette, spacing, typography, and shared focus styles in `app/globals.css` and `tailwind.config.ts`.
- Keep content hierarchy clear and layouts responsive; use color and motion purposefully.
- Do not add unverified metric displays, unnecessary gradients, or hover-only interaction.

## Interaction and accessibility

- Use links for navigation and buttons for actions. Give controls descriptive accessible names and preserve keyboard operation.
- Keep touch controls comfortably sized, with a target of at least 44px where practical.
- Honor `prefers-reduced-motion`; decorative animation must not block content or navigation.
- Preserve native touch scrolling. Desktop smooth scrolling must not capture events or break drawers, dialogs, keyboard navigation, or browser history.
- Loading skeletons and status messages must reflect actual loading, success, and failure states.

## Responsive behavior

- Use mobile-first layouts and account for narrow screens, safe areas, and both portrait and landscape.
- Verify representative narrow phone, tablet, and desktop widths, checking for clipped content and document-level horizontal overflow.
- Do not depend on device-specific APIs without a usable fallback.

## Performance

- Avoid repeated layout-triggering animation and unnecessary work while a tab is hidden or the user is actively scrolling.
- Use existing image/font optimization patterns. Do not publish a performance score or guarantee unless it was measured against the current build.
