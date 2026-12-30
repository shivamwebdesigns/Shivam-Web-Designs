# Database & Data Models

Check the current route and store implementation before extending these models. Firestore access is performed through the server-side Firebase Admin SDK; `firestore.rules` denies direct browser reads and writes.

## Inquiry collection

Both contact and project submissions are documents in `inquiries`, with common fields `kind`, `name`, `email`, `emailStatus`, and server-generated `createdAt`. `emailStatus` is `pending`, `sent`, `not_configured`, or `failed`; email delivery is separate from successful persistence.

- Project fields: `company`, `projectType`, `budget`, `timeline`, `description`, `referenceUrl`, `additionalRequirements`.
- Contact fields: `subject`, `message`.
- The admin API additionally manages `isDone` and `completedAt`.

`lib/inquiry-store.ts` defines the submitted record shape. `app/api/inquiry/route.ts`, `app/api/contact/route.ts`, and `app/api/admin/inquiries/route.ts` define validation and response behavior. Project description is 10–2,000 characters; contact message is 5–3,000 characters. Other limits are documented in [`API.md`](API.md).

## Reviews and coupon redemptions

- Reviews are stored in `reviews`. They include a server-generated document ID, name/email, rating, comment, optional company/role/package name, discount fields, verification flag, and creation timestamp.
- Public review responses remove the email field. Admin review access is separate and authenticated.
- `coupon_redemptions` uses a code-and-normalized-email document key to record redemption. In-memory fallback state is not durable across process restarts.

See `lib/review-store.ts` and `lib/coupon-store.ts` for the actual store and fallback behavior.

## Browser storage

`localStorage` is convenience state, not a trusted or durable order record. Current keys include:

- `swd-cart`: selected package, add-ons, client details, and existing site.
- `swd-remember-profile` and `swd-client-profile`: opt-in remembered contact details.
- `swd-used-coupons` and `swd-active-promo`: client-side promotion state.
- `swd-submitted-orders`: local order history.
- `swd-cookie-consent`: the selected cookie-notice choice.

Avoid placing secrets, payment credentials, or sensitive customer records in browser storage.

## Packages and founder data

`data/packages.ts` is the source of truth for package/add-on prices and scope. Founder and site metadata live in the `data/` configuration. Do not copy stale prices or personal contact details into documentation; the business card generates its vCard from its current contact data.

## Firebase configuration

Set public Firebase web configuration with the relevant `NEXT_PUBLIC_FIREBASE_*` variables and server-only Admin credentials with `FIREBASE_PROJECT_ID`, `FIREBASE_CLIENT_EMAIL`, and `FIREBASE_PRIVATE_KEY`. Set `FIREBASE_ADMIN_EMAIL` for owner authorization. Configure `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` only when email notifications are required. Never expose service-account values through a `NEXT_PUBLIC_` variable.

Submissions require working Firestore configuration to persist. Review the Firebase Admin initialization code and deployment environment before claiming the dashboard or intake service is operational.
