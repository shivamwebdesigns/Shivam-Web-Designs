# Application Architecture

## System overview

The primary public site is a Next.js App Router application deployed on Vercel. It uses React, TypeScript, and Tailwind CSS. Server route handlers run with the Node.js runtime where declared. A standalone business-card experience and static compatibility files are maintained separately.

## Main layers

- `app/`: public pages, legal pages, sitemap/robots metadata, and API route handlers.
- `components/`: shared navigation, footer, package/cart UI, review UI, and client-side effects.
- `data/`: package, project, founder, and site configuration.
- `lib/`: Firebase Admin access, inquiry/review stores, email notifications, coupon logic, SEO helpers, and rate limiting.
- `public/`: static assets, manifests, crawler references, and the standalone business card.
- `website/` and selected root files: static-host mirrors. Keep only established mirror pairs synchronized; App Router pages are not mirrored as HTML.

## Route responsibilities

- `/`: studio overview and links to projects, packages, reviews, and inquiries.
- `/projects` and `/projects/[slug]`: project index and details.
- `/packages`, `/orders`: package selection and client-side order summary.
- `/about`, `/founder`, `/contact`, `/start-project`, `/reviews`: studio information and client contact flows.
- `/search`: internal search, marked `noindex` and omitted from the sitemap.
- `/seo-strategy`: educational guide to 15 search and growth disciplines, with applicability cues and starting points. It does not define service or package scope.
- `/businesscard`: independent digital business card.
- `/admin`: private owner tools; access control is enforced by server APIs.
- `/privacy`, `/terms`, `/license`: legal content.

## Request and data flows

1. The browser requests a page and Next.js serves the route, metadata, and applicable structured data.
2. Contact and project forms submit to `/api/contact` or `/api/inquiry`.
3. The server validates fields, attempts to save the inquiry to Firestore, and then attempts optional email notification. A saved record and a sent email are separate outcomes.
4. Admin inquiry/review APIs verify a Firebase ID token and enforce the owner authorization rule.
5. Public review and coupon flows use their respective API routes and stores. Their in-memory fallback behavior is not durable persistence.

## Search discovery

`lib/seo.ts`, `app/sitemap.ts`, and `app/robots.ts` provide route metadata and crawler discovery. The global entity graph and page-specific JSON-LD are separate; page schema must agree with visible content. `/seo-strategy` is included in the sitemap, while `/search`, `/orders`, `/admin`, and API routes are excluded or disallowed as appropriate.

Machine-readable `/llms.txt` references are kept in sync between `public/` and `website/`.

## Runtime constraints

- Keep private Firebase and email credentials server-only.
- Do not report success before required persistence completes.
- Keep route-specific behavior and the standalone card isolated from unrelated shared changes.
- Do not state performance scores or response-time guarantees without current measurements.
