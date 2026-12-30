# Product Requirements Document

**Product:** ShivamWebDesigns studio website and client intake platform
**Status:** Current product scope
**Canonical domain:** <https://shivamwebdesigns.online>

## Purpose

Present the founder-led web design and frontend engineering studio, show real work and current package scope, and provide clear ways to contact the studio. The site also demonstrates the studio's interactive web work through a standalone digital business card.

## Audience

- Small businesses, independent creators, and founders evaluating a new website or redesign.
- Existing clients contacting the studio, submitting a review, or following up on a package inquiry.
- Visitors evaluating the studio's work, approach, and technical capabilities.

## Product goals

1. Make current package scope, standard pricing, and delivery windows easy to compare.
2. Keep public pages usable on phone, tablet, and desktop, including keyboard and reduced-motion users.
3. Collect contact and project inquiries with server-side validation and clearly distinguish successful storage from optional email delivery.
4. Protect private inquiry data behind server-side owner authentication.
5. Publish useful, factual search content without promises of rankings, traffic, or AI citations.

## Public product scope

- Homepage, project index and project detail pages, About, Founder, Packages, Contact, Start a Project, Reviews, Orders, Search, and legal pages.
- `/businesscard` remains a separate interactive card experience.
- `/seo-strategy` is an educational guide to 15 search and growth disciplines. It is not a representation that every topic is offered as a studio service or included in a package.
- Internal search is intentionally `noindex` and omitted from the sitemap.
- A private `/admin` surface provides owner access to inquiry and review management where supported by the current implementation.

## Commercial scope

The source of truth for package and add-on content is [`data/packages.ts`](../data/packages.ts).

| Package | Standard price | Scope | Delivery |
| --- | ---: | --- | --- |
| Starter | ₹999 | One scrolling page | 1–2 days |
| Growth | ₹1,999 | One page with 4–5 sections, inquiry form, and basic SEO metadata | 3–5 days |
| Pro | ₹2,999 | Up to three pages, analytics setup, and sitemap/Search Console setup | 5–7 days |

Current add-ons: subdomain setup ₹299 (included with Pro), logo design ₹199, copywriting ₹399 per page, extra revisions ₹399, extra page ₹599, and maintenance ₹599 per month. Promotional offers are conditional; their validation and eligibility are defined by current application code and published package terms.

## Core functional requirements

- Package selection and add-ons update the client-side order summary.
- Contact and project inquiry submissions validate input on the server and attempt Firestore persistence before returning success.
- Resend is an optional notification channel; email failure must not be reported as successful delivery.
- Review submission and coupon validation must use the current API behavior; do not claim durable persistence when the configured store is unavailable.
- Admin API access must verify a Firebase ID token and enforce the configured owner identity server-side.
- Metadata, canonical URLs, sitemap entries, robots directives, and JSON-LD must match visible page content.
- Keep static compatibility files and their root/`website/` mirrors synchronized where those files are maintained in pairs.

## Non-goals and claims policy

- The strategy guide does not expand the studio's services or change package inclusions.
- Do not invent projects, reviews, clients, metrics, performance scores, locations, or business outcomes.
- Do not guarantee rankings, Core Web Vitals scores, conversions, or inclusion in AI-generated answers.
- Avoid adding a new framework or runtime dependency without an explicit product need.

## Measurement

Use real production measurements and feedback when available. Any performance or conversion target must be labeled as a target until independently measured; it is not a public guarantee.
