# Security & Access

This companion reference focuses on administrator access and data boundaries. See [`SECURITY.md`](SECURITY.md) for general implementation guidance.

## Public and private surfaces

- Public routes include the studio, portfolio, packages, contact, project inquiry, reviews, legal pages, and business card.
- `/admin` is an unlinked, noindex owner dashboard. A hidden route or noindex directive is not an access control.
- Admin API handlers verify the Firebase ID token server-side. The configured `FIREBASE_ADMIN_EMAIL` must match a verified token email, and the Firebase sign-in provider must be Google. The dashboard does not define an independent MFA mechanism.
- `/api/admin/inquiries` supports paginated reads and completion updates. `/api/admin/reviews` supports review management. Both require authorization; check route code for exact status behavior.

## Firebase and environment

- Browser Firebase configuration uses public `NEXT_PUBLIC_FIREBASE_*` values only.
- Firebase Admin configuration (`FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, `FIREBASE_PRIVATE_KEY`) and `FIREBASE_ADMIN_EMAIL` are server-only.
- `firestore.rules` denies all direct client reads and writes. The server Admin SDK bypasses those rules and must not be imported by client components.
- Resend settings are optional and server-side. Firestore save success and notification delivery are separate outcomes.

## Data and privacy

The public app collects inquiry and review submissions, uses local storage for order/profile preferences, and loads Google AdSense. The cookie notice presents Essential and Accept choices and stores the selected value as `swd-cookie-consent`; consult the implementation before describing exactly what scripts or cookies those choices control.

Do not claim that the site has no tracking, automatic deletion after a fixed period, or certified GDPR/DPDP compliance unless those claims are backed by the live policy and operational process. Consult the published privacy page for visitor-facing disclosures.

## Response headers

`next.config.ts` configures `X-Content-Type-Options`, `Referrer-Policy`, cache directives, and noindex response headers for selected private routes. Validate production headers directly before asserting CDN, HSTS, CSP, or frame-embedding protections.
