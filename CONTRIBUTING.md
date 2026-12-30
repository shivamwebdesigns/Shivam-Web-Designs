# Contributing

## Setup

Use Node.js 22 as specified in `package.json`:

```bash
npm ci
npm run dev
```

Before submitting a change, run the checks relevant to it. The common project checks are:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

`npm run build` may need network access to retrieve fonts through `next/font`.

## Changes

- Follow the existing Next.js, TypeScript, React, and Tailwind patterns.
- Keep changes focused and update related current documentation.
- Preserve accessibility, responsive behavior, and reduced-motion support.
- Do not commit credentials, private customer data, or generated build output.
- Review [ASSET_RIGHTS.md](ASSET_RIGHTS.md) before adding or reusing media; the MIT license does not cover studio brand assets.
- Report security issues privately to <shivamwebdesigns23@gmail.com> rather than publishing exploit details.
