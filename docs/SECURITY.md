# Security Guidelines

This document describes repository-level controls, not a security certification. Verify deployed configuration independently before making operational or compliance claims.

## Authentication and data access

- Public site routes do not require sign-in. Admin APIs require a Firebase ID token verified server-side.
- `lib/admin-auth.ts` requires a verified email matching `FIREBASE_ADMIN_EMAIL` and the Google sign-in provider. Client-side UI state is not authorization.
- `firestore.rules` denies direct browser reads and writes. Firebase Admin code belongs only in server-side modules and routes.
- Inquiry API responses are not public; admin inquiry responses use `private, no-store`.

## Secrets and inputs

- Keep Firebase Admin credentials, Resend credentials, and other private keys in server runtime environment variables; never commit them or prefix them with `NEXT_PUBLIC_`.
- Public Firebase web configuration may use `NEXT_PUBLIC_FIREBASE_*`.
- Validate, normalize, and length-bound untrusted inputs at API boundaries. Treat all browser-provided data as untrusted.
- Do not log inquiry content, credentials, or personal information. Keep diagnostic logging limited to error metadata.
- Resend notification is optional and separate from Firestore persistence. Do not report notification success unless delivery succeeds.

## Headers and browser integrations

`next.config.ts` currently sets `X-Content-Type-Options: nosniff` and `Referrer-Policy: strict-origin-when-cross-origin`, plus route-specific caching and `X-Robots-Tag` headers. Do not claim HSTS, CSP, frame protections, or other headers unless verified in the deployed response.

The app loads Google AdSense and displays a cookie notice that records the user's choice in local storage. Review `app/layout.tsx`, `components/CookieConsent.tsx`, and the privacy page when changing ads, consent behavior, or privacy language. Do not describe this as zero tracking or as a consent system that blocks scripts unless the implementation does so.

## Data handling

Contact and project inquiries are sent to server-side Firestore and may be sent through Resend when configured. Reviews and coupon workflows have in-memory fallback paths; those are not durable. Do not claim a retention period, deletion schedule, or regulatory compliance guarantee unless supported by the deployed policy and process.

## Security checklist for changes

- No secrets, real customer data, or service-account material added to tracked files.
- Server-side authorization and validation remain enforced for protected operations.
- Errors do not disclose credentials, personal data, or stack traces to public clients.
- Dependencies are kept focused and reviewed when changed.
