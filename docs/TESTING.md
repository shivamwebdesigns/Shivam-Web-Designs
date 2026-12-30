# Testing Strategy

Run checks relevant to the change and report unavailable checks. Passing a local check does not establish production availability or a performance guarantee.

## Automated checks

```bash
npx tsc --noEmit
npm run lint
node -c website/script.js
npm run build
```

`npm run build` uses `next/font` and may require network access to the configured font provider. The static script syntax check applies when `website/script.js` changes.

## Functional checks

- Verify the changed route on mobile and desktop widths; check 320px narrow screens where applicable and confirm no unintended horizontal overflow.
- Check keyboard operation, visible focus, accessible labels, and reduced-motion behavior for changed interactions.
- For forms, test valid and invalid input, loading/error states, honeypot behavior where relevant, and server persistence versus optional email delivery.
- For admin changes, verify missing/invalid token and wrong-owner denial, and ensure private responses are not cached.
- For metadata changes, inspect rendered title/description, canonical URL, structured data, robots behavior, and sitemap membership.
- For static-file changes, verify intended root and `website/` mirror parity.
- For scrolling or animation changes, test native touch scrolling, keyboard access, drawer/dialog interactions, and reduced-motion preferences.

## Route and HTTP checks

Test affected routes against the local app or production site explicitly. Common production paths include `/`, `/packages`, `/projects`, `/founder`, `/businesscard`, `/contact`, `/start-project`, `/reviews`, `/privacy`, `/terms`, `/sitemap.xml`, and `/robots.txt`. `/search` should be `noindex`; admin and API routes have their own access behavior and should not be expected to return public-page status codes.

To test a local Next.js deployment, start `npm run dev` or `npm run start` in a separate terminal, then request the relevant URLs with `curl -I`. Do not use `python -m http.server` as a substitute for Next.js routing or APIs.

## Completion

Review `git diff --check`, `git diff`, and `git status`. Do not mark a check as passed unless it was run successfully.
