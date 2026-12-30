# Code Style & Conventions

Follow the patterns in the neighboring code first. The primary application is Next.js, React, TypeScript, and Tailwind; the standalone static business card and compatibility files use HTML, CSS, and vanilla JavaScript.

## Application code

- Keep server components and server-only helpers on the server; mark browser-interactive components with `'use client'`.
- Use TypeScript types for component props and API data. Prefer existing shared helpers and data definitions over duplicated business rules.
- Use semantic HTML, descriptive accessible names, keyboard-friendly controls, and visible focus styles.
- Use Tailwind utilities and existing CSS variables. Keep global styles in `app/globals.css` and avoid unrelated style overrides.
- Use `camelCase` for variables/functions and `PascalCase` for React components and types. Keep filenames consistent with their surrounding directory.

## Static compatibility files

- Do not assume every app route has a static mirror. Check existing files before editing.
- Where a root and `website/` static file are maintained as a pair, update both in the same change and verify parity.
- Keep standalone scripts scoped; prefer `requestAnimationFrame` for visual animation and respect reduced-motion preferences.

## General

- Keep functions focused and avoid unnecessary dependencies or abstractions.
- Bound and validate untrusted input at server boundaries; never expose credentials or private customer data.
- Avoid fake metrics, unsupported performance guarantees, emoji as functional icons, and unneeded code comments.
- Use `node -c website/script.js` for the standalone script when it changes; use `npx tsc --noEmit` for TypeScript changes.
