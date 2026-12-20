# API Contracts & Protocols
# 10 / API.md

## 1. Conventions
- Base URL: `https://shivamwebdesigns.online`
- Architecture: Next.js App Router APIs + Vercel static edge rewrites
- Data Formats: MIME `text/vcard; charset=utf-8` (vCard), MIME `application/ld+json` (Schema.org), RFC 6068 `mailto:` URI scheme
- Clean URLs: Enforced by Vercel (`cleanUrls: true`)

## 2. Edge Routing Matrix (`vercel.json`)
| Route Source | Destination Target | Status | Purpose |
| :--- | :--- | :--- | :--- |
| `/` | `/website/index.html` | 200 OK | Studio Flagship Landing Page |
| `/businesscard` | `/website/businesscard.html` | 200 OK | Dedicated 3D Business Card |
| `/card` | `/website/businesscard.html` | 200 OK | Short alias for business card |
| `/business-card` | `/website/businesscard.html` | 200 OK | Hyphenated alias for business card |
| `/privacy` | `/website/privacy.html` | 200 OK | Privacy Policy (DPDP / GDPR) |
| `/terms` | `/website/terms.html` | 200 OK | Terms of Service & Engagement |
| `/sitemap.xml` | `/website/sitemap.xml` | 200 OK | XML Sitemap for search engines |
| `/robots.txt` | `/website/robots.txt` | 200 OK | Bot crawling directives |

## 3. Protocol 1: vCard Download Contract
- MIME Type: `text/vcard;charset=utf-8;`
- Trigger: Client click on `#btn-contact`
- File Name: `Shivam_WebDesigns.vcf`
- Payload Schema: RFC 2426 vCard v3.0

## 4. Protocol 2: Project Brief Persistence & Notification
- Endpoint: `POST /api/inquiry`
- Persistence: Firestore `inquiries` collection through Firebase Admin SDK; requires server-side Firebase service-account configuration
- Notification: Optional Resend notification to `CONTACT_EMAIL` (defaults to the studio inbox); requires `RESEND_API_KEY` and a Resend-verified `CONTACT_FROM_EMAIL`
- Reply-To: The inquiring client's validated email address
- Budget: INR-denominated ranges
- Success: Returned only after Firestore saves the inquiry; email outcome is stored separately as `sent`, `failed`, or `not_configured`
- Storage Error: `503` when the inquiry cannot be saved; no success response is returned
- Subject Line: `[Project Quotation Request] [Inquiry ID]`
- Body Structure:
  ```
  New Project Quotation Request
  Inquiry ID: [Inquiry ID]
  Client: [Name]
  Email: [Email]
  Company: [Company Name]
  Service: [Selected Service]
  Estimated investment (INR): [Selected Budget]
  Timeline: [Selected Timeline]
  Reference URL: [Optional URL]

  Project description:
  [User's project description]

  Additional notes:
  [Optional notes]

  Submitted via https://shivamwebdesigns.online/start-project
  ```

## 5. Protocol 3: Contact Message Persistence & Notification
- Endpoint: `POST /api/contact`
- Persistence: Same Firestore `inquiries` collection with `kind: "contact"`
- Notification: Optional Resend email; result is stored on the inquiry record
- Success: Returned only after Firestore saves the message
- Validation: Name (1–120), email, subject (up to 150), message (5–3,000 characters)

## 6. Protocol 4: Private Inquiry Read API
- Endpoint: `GET /api/admin/inquiries`
- Authentication: `Authorization: Bearer <Firebase ID token>`
- Authorization: Server verifies the token, requires a verified email matching `FIREBASE_ADMIN_EMAIL` (configured as `shivamwebdesigns23@gmail.com`), and requires `firebase.sign_in_provider` to be `google.com`
- Pagination: 50 newest records per request; pass the returned `nextCursor` as `?cursor=...`
- Cache: `Cache-Control: private, no-store`
- Errors: `401` missing/invalid token, `403` unauthorized account, `400` invalid cursor, `503` missing Firebase configuration or storage failure

## 7. Protocol 5: Apple Wallet Pass Status (`/api/wallet-pass`)
- Endpoint: `GET /api/wallet-pass?format=status` (`app/api/wallet-pass/route.ts`)
- Purpose: Reports whether Apple Developer PassKit `.pkpass` signing credentials (`APPLE_PASS_TYPE_ID`, `APPLE_TEAM_ID`, `APPLE_PASS_CERT_P12`, `APPLE_PASS_CERT_PASSWORD`) are configured on the server; powers the iPhone **Add to Apple Wallet** button & pass modal on `/businesscard`.

## 8. Protocol 6: Schema.org JSON-LD Knowledge Graph
- Location: `<script type="application/ld+json">` in `app/layout.tsx`, `app/packages/page.tsx`, and `app/projects/[slug]/page.tsx`
- Entities:
  - `@type: ["ProfessionalService"]`
  - `@type: "WebSite"` & `"WebPage"` (`SpeakableSpecification`)
  - `@type: "OfferCatalog"` & `"SoftwareApplication"` (`ShivamWebDesigns AI`)
  - `@type: "BreadcrumbList"` & `"CreativeWork"`
  - `@type: "FAQPage"` (with structured answers)
