# Testing Strategy
# 07 / TESTING.md

## 1. Testing Goals
- Ensure 100% functional reliability across all core user journeys.
- Verify 60fps hardware-accelerated 3D card rotation and orientation switching.
- Validate sub-2.0s page load times on standard 4G mobile connections.
- Ensure zero broken links or 404 routing errors across all aliases.

## 2. Test Types
### Manual & Visual Verification
- Check the homepage, founder, and packages pages at 320px, 375px, tablet, and wide desktop widths; confirm headings and controls stay within the viewport, there is no document-level horizontal overflow, and horizontal card tracks remain swipeable.
- Verify the static header collapses to its drawer before desktop navigation overflows, and that the 320px project CTA remains icon-only but accessible.
- Verify the cookie notice clears the mobile navigation dock and back-to-top control, button/link hover and press states remain smooth, and all controls retain 44px touch targets.
- Verify the route loading skeleton is visible during navigation, announces its loading state to assistive technology, and stops shimmering when reduced motion is enabled.
- Verify the founder page displays and opens the external portfolio link, with the portfolio included in founder metadata/structured data.
- Verify smooth anchor scrolling on touch and desktop devices, and confirm `prefers-reduced-motion` disables decorative animation.
- Confirm the reading progress indicator follows page scroll, resets on route navigation, and does not intercept pointer input.
- On desktop, confirm canvas drawing pauses during active scroll, resumes after scrolling, and idles when the tab is hidden.
- Verify founder image, page title/description, Open Graph metadata, and sitemap image URL use the current founder asset.
- Verify each route has one canonical URL and `en-IN` metadata, and that page-specific JSON-LD appears only on routes with matching visible content.
- Verify `/seo-strategy` presents all 15 strategy areas with best-fit cues, scenario-based starting points, working section anchors, and an explicit distinction from package offerings; confirm it appears in search discovery and the sitemap.
- Verify `/search` returns a `noindex` directive, remains crawlable in `robots.txt`, and is absent from both generated and static sitemaps.
- Parse generated and static sitemap XML, confirm image URLs and routes are current, and compare root/`website/` static metadata and crawler-file mirrors.
- 3D Business Card: Drag to rotate 360°, tap to flip, click Front/Back buttons, toggle Portrait/Landscape mode, and verify vCard download.
- Project Brief Form: Submit valid details and verify Firestore persistence; verify the user is not told that email was sent unless Resend accepts it.
- Contact Form: Submit valid details and verify Firestore persistence; verify the server no longer logs message contents.
- Admin Dashboard: Verify the authorized owner can sign in with Google and load inquiries, and confirm an unverified, non-Google, or non-owner token is denied with `403`.
- Firestore Rules: Verify browser clients cannot directly read or write inquiry documents.
- Case Study Inspector: Open each case study modal, verify dynamic content population and responsive layout.

### Automated Syntax & Build Verification
- JavaScript Syntax Validation: `node -c website/script.js`
- Embedded Card Script Syntax: Validate script blocks with Node.js parser.
- HTML Structure Validation: Verify valid closing tags, doctypes, and semantic hierarchy.
- Next.js Build and Type Check: `npm run build` and `npx tsc --noEmit`
- API Access Control: `GET /api/admin/inquiries` without a bearer token returns `401`; an authenticated non-owner returns `403`.

### Edge Route & HTTP Status Verification
- Test all Vercel clean URL routes and mirrors:
  - `GET /` → `200 OK`
  - `GET /businesscard` → `200 OK`
  - `GET /card` → `200 OK`
  - `GET /privacy` → `200 OK`
  - `GET /terms` → `200 OK`
  - `GET /sitemap.xml` → `200 OK`
  - `GET /robots.txt` → `200 OK`

## 3. Testing Commands
```bash
# 1. Start local dev server
python3 -m http.server 8000

# 2. Syntax check core JavaScript
node -c website/script.js

# 3. Verify all local endpoints
python3 -c "
import urllib.request
routes = ['', 'businesscard.html', 'card.html', 'privacy.html', 'terms.html', 'sitemap.xml', 'robots.txt']
for r in routes:
    res = urllib.request.urlopen(f'http://localhost:8000/{r}')
    print(f'{r:25} -> {res.status} OK')
"

# 4. Verify live production deployment
python3 -c "
import urllib.request
routes = ['', 'businesscard', 'card', 'privacy', 'terms', 'sitemap.xml', 'robots.txt']
for r in routes:
    res = urllib.request.urlopen(f'https://shivamwebdesigns.online/{r}')
    print(f'{r:25} -> {res.status} OK')
"
```

## 4. Definition of Done Checklist
- [x] JavaScript syntax passes `node -c`.
- [x] All 7 production routes return HTTP 200 OK.
- [x] Mobile portrait mode verified on viewport < 540px.
- [x] vCard download creates valid RFC 2426 `.vcf` file.
- [x] Project brief form validates inputs and formats output cleanly.
- [x] Zero console errors during interaction.
