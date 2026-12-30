# Shivam Web Designs — Contributor Instructions

Read the relevant current documents in [`docs/`](docs/) before significant work. The application and code are authoritative when documentation is stale; update the directly related documentation as part of the change.

## Project structure

- The primary app is Next.js App Router with React, TypeScript, and Tailwind CSS.
- `app/` contains routes and API handlers; `components/`, `data/`, and `lib/` contain shared UI, content data, and server/client helpers.
- `website/` plus selected root/public files contain standalone static compatibility experiences. When editing a mirrored static asset, preserve its established mirror pair.
- Check `package.json` for the current Node version and available scripts.

## Working rules

- Keep changes focused and follow local patterns; do not add a framework or runtime dependency without need.
- Keep private credentials server-side, validate untrusted input, and do not invent reviews, metrics, or business claims.
- Preserve accessible semantic markup, keyboard operation, reduced-motion behavior, and responsive layouts.
- Update docs that the code change makes inaccurate; avoid treating historical planning documents as live specifications.

## Validation and delivery

- Run the smallest relevant checks, plus `npx tsc --noEmit` and `node -c website/script.js` when applicable.
- For site changes, check affected routes and responsive behavior; report checks that could not run.
- Review `git diff` and `git status`; do not discard unrelated work.
