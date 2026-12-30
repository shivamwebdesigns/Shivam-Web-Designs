# Technical Architecture

For route responsibilities and the system overview, see [`ARCHITECTURE.md`](ARCHITECTURE.md). This document records implementation-level constraints.

## Runtime

- Node.js 22 is specified by `package.json`.
- Next.js App Router, React, TypeScript, and Tailwind CSS power the primary site.
- API handlers declare the Node.js runtime where required for Firebase Admin access.
- The standalone business card and established static compatibility files remain separate from App Router components.

## Application boundaries

- `app/` owns page routes, metadata routes, and HTTP handlers.
- `components/` contains shared UI and client interactions.
- `data/` is the source of truth for published packages, site metadata, founder profile, and project entries.
- `lib/firebase/admin.ts` provides server-side Firebase Admin access; browser code must not import it.
- `lib/inquiry-store.ts` persists contact and project inquiries; `lib/review-store.ts` and `lib/coupon-store.ts` implement their respective workflows.

## API handlers

The current handlers are `/api/contact`, `/api/inquiry`, `/api/reviews`, `/api/coupons/validate`, `/api/chat`, `/api/admin/inquiries`, and `/api/admin/reviews`. Payloads, limits, and response behavior are described in [`API.md`](API.md) and should be checked against their route files before changing this document.

## Persistence and failure behavior

- Firestore access for inquiries and admin operations is server-side.
- Inquiry success is returned after Firestore persistence; Resend notification is optional and separately tracked.
- Review and coupon stores currently include in-memory fallback paths. Those fallbacks do not survive process restarts and must not be described as durable storage.
- Browser order/profile state uses local storage. Treat it as client-side convenience, not a trusted record of a completed purchase.

## SEO and static assets

- `lib/seo.ts` builds canonical/social metadata and route JSON-LD.
- `app/sitemap.ts` generates the sitemap; `app/robots.ts` defines crawler rules.
- `/search` is `noindex` and not in the sitemap. `/seo-strategy` is an educational, indexable page, not a declaration of service scope.
- `next.config.ts` defines caching and response headers. Review it before documenting header or cache guarantees.
- `public/llms.txt` and `public/llms-full.txt` are mirrored under `website/`.

## Build and deployment

`npm run build` requires access to the configured Next.js font provider because the application uses `next/font`. Do not claim a successful production build or Lighthouse score unless the check actually passes in the current environment.
