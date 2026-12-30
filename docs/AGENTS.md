# AI Coding Agent Instructions

Use this document with the repository-level [`AGENTS.md`](../AGENTS.md). The current application is a Next.js App Router project using React, TypeScript, and Tailwind; do not apply legacy vanilla-only guidance to App Router code.

## Sources of truth

- `PRD.md` describes current user and product scope.
- `DESIGN_SYSTEM.md` and `FRONTEND_SPECIFICATION.md` describe implemented UI patterns.
- `ARCHITECTURE.md`, `TECHNICAL_ARCHITECTURE.md`, `DATABASE.md`, and `API.md` describe current application boundaries and data behavior.
- `SECURITY.md` and `SECURITY_AND_ACCESS.md` describe security controls and known limitations.
- `CODE_STYLE.md`, `TESTING.md`, and `UX_FLOWS.md` support implementation and verification.
- `FEATURES_TICKET_LIST.md` is historical, not a backlog or source of current acceptance criteria.

When a document conflicts with code, inspect the relevant implementation, follow the code's intended behavior, and correct stale documentation rather than reproducing it.

## Implementation guidance

- Inspect the current route, data source, related component, and existing tests before changing behavior.
- Prefer focused changes and existing shared helpers. Avoid speculative features, unsupported business claims, and unnecessary dependencies.
- Keep private Firebase Admin code server-only; validate and bound untrusted input.
- Preserve responsive layout, semantic markup, keyboard access, visible focus, and reduced-motion support.
- Maintain `website/` and root/public compatibility mirrors only where the corresponding pair exists.

## Verification

Use commands from `package.json`; ordinarily run the relevant focused checks and `npx tsc --noEmit` for TypeScript changes. `npm run build` may require network access for `next/font`. Report an unavailable or failed check accurately. Review the final diff and leave unrelated changes untouched.
