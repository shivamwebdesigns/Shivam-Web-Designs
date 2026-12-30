# ShivamWebDesigns

Founder-led web design and frontend engineering studio based in India. This repository contains the studio website, project portfolio, package and inquiry flows, interactive business card, and private administration tools.

- **Website:** <https://shivamwebdesigns.online>
- **Founder portfolio:** <https://purohitbhagyesh.devs.li>
- **Business card:** <https://shivamwebdesigns.online/businesscard>

## Application

The primary application uses Next.js App Router, React, TypeScript, and Tailwind CSS. Public page headings use a direct, overline-free hierarchy. The standalone business card and a small set of static-host compatibility files are maintained separately; the Next.js application is the source of truth for App Router pages.

### Public routes

| Route | Purpose |
| --- | --- |
| `/` | Studio overview, work, packages, reviews, and inquiry links |
| `/projects` and `/projects/[slug]` | Portfolio and project details |
| `/packages` | Current package pricing, add-ons, offers, and FAQs |
| `/about` and `/founder` | Studio story and founder profile |
| `/contact` and `/start-project` | Contact and project inquiry forms |
| `/reviews` | Published reviews and review submission |
| `/orders` | Client-side order summary |
| `/search` | Internal site search; intentionally `noindex` and excluded from the sitemap |
| `/seo-strategy` | Educational guide to 15 search disciplines; not a service list or package promise |
| `/businesscard` | Standalone interactive digital business card |
| `/privacy`, `/terms`, `/license` | Legal information |
| `/admin` | Private owner dashboard; requires server-verified authentication |

## Current packages

Package data is maintained in [`data/packages.ts`](data/packages.ts). Check that file and the Packages page for current terms before quoting.

| Package | Price | Scope | Typical delivery |
| --- | ---: | --- | --- |
| Starter | ₹999 | One scrolling page | 1–2 days |
| Growth | ₹1,999 | One page with 4–5 sections and basic SEO metadata | 3–5 days |
| Pro | ₹2,999 | Up to three pages, analytics, and sitemap/Search Console setup | 5–7 days |

Current add-ons include subdomain setup (₹299, included with Pro), logo design (₹199), copywriting (₹399/page), extra revisions (₹399), an extra page (₹599), and monthly maintenance (₹599/month). Offer eligibility and redemption rules are shown in the application; do not treat promotional pricing as the standard package price.

## Architecture and data

- **UI:** Next.js App Router with server and client React components.
- **Styles:** Tailwind CSS and shared global styles in `app/globals.css`.
- **Inquiry storage:** Firestore through server-side Firebase Admin code. Browser clients do not access inquiry documents directly.
- **Email:** Resend notifications are optional; a saved inquiry is distinct from successful email delivery.
- **Reviews and offers:** Review, coupon, and admin behavior is implemented in the matching API routes and `lib/` stores. Review or coupon persistence can use in-memory fallback behavior when Firestore is unavailable; do not describe that fallback as durable storage.
- **Static compatibility files:** Files in `website/` and their root mirrors are maintained for static hosting. Keep those pairs synchronized when changing a mirrored asset.

## Search and content

The site publishes canonical route metadata, a generated sitemap and robots rules, page-specific structured data where it matches visible content, and synchronized `/llms.txt` references. `/search` is `noindex`; `/seo-strategy` is indexable educational content and does not claim that the studio provides all 15 disciplines. Rankings, traffic, Core Web Vitals scores, and AI citations are not guaranteed.

## Development

Use Node.js 22 as specified by `package.json`.

```bash
npm ci
npm run dev
```

Useful checks:

```bash
npx tsc --noEmit
npm run lint
node -c website/script.js
npm run build
```

The production build uses `next/font`; build-time font retrieval requires network access to the configured font provider.

## Documentation

| Document | Scope |
| --- | --- |
| [`docs/PRD.md`](docs/PRD.md) | Current product scope, users, and requirements |
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | Visual tokens, responsive rules, and accessibility |
| [`docs/FRONTEND_SPECIFICATION.md`](docs/FRONTEND_SPECIFICATION.md) | Frontend components and interaction patterns |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | Application layers and route responsibilities |
| [`docs/TECHNICAL_ARCHITECTURE.md`](docs/TECHNICAL_ARCHITECTURE.md) | Runtime, deployment, and technical decisions |
| [`docs/DATABASE.md`](docs/DATABASE.md) | Firestore, local storage, review, and contact data |
| [`docs/API.md`](docs/API.md) | HTTP endpoints and request behavior |
| [`docs/SECURITY.md`](docs/SECURITY.md) | Security controls and data handling |
| [`docs/SECURITY_AND_ACCESS.md`](docs/SECURITY_AND_ACCESS.md) | Admin access and threat-model reference |
| [`docs/CODE_STYLE.md`](docs/CODE_STYLE.md) | TypeScript, React, CSS, and static-file conventions |
| [`docs/TESTING.md`](docs/TESTING.md) | Build, type-check, responsive, and route verification |
| [`docs/UX_FLOWS.md`](docs/UX_FLOWS.md) | Current visitor and owner journeys |
| [`docs/FEATURES_TICKET_LIST.md`](docs/FEATURES_TICKET_LIST.md) | Feature history and acceptance notes |
| [`docs/AGENTS.md`](docs/AGENTS.md) | Contributor and agent operating guidance |

For contribution setup, see [`CONTRIBUTING.md`](CONTRIBUTING.md). The MIT license covers software source code; brand assets and media are governed by [`ASSET_RIGHTS.md`](ASSET_RIGHTS.md).
