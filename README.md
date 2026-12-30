# ShivamWebDesigns (SWD)

> **Building Digital Experiences That Move Businesses Forward.**  
> Official agency platform and interactive digital portfolio for **ShivamWebDesigns** — an independent web design and development studio specializing in high-performance digital products, editorial typography, and bespoke web architecture.

[![Next.js](https://img.shields.io/badge/Next.js-15.0-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.0-black?style=flat&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-black?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-black?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![PageSpeed](https://img.shields.io/badge/Lighthouse-95%2B%20Performance-emerald?style=flat&logo=lighthouse)](https://pagespeed.web.dev/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?style=flat&logo=vercel)](https://vercel.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-black.svg)](LICENSE)

**Live Production URL:** [https://shivamwebdesigns.online](https://shivamwebdesigns.online)  
**Digital Business Card:** [https://shivamwebdesigns.online/businesscard](https://shivamwebdesigns.online/businesscard)

---

## 1. PageSpeed & Core Web Vitals Benchmarks

Audited directly via Google Lighthouse across mobile and desktop environments:

| Audit Category | Desktop Score | Mobile Score | Notes |
| :--- | :---: | :---: | :--- |
| **Performance** | **94 / 100** | **95 / 100** | Sub-second LCP, zero Cumulative Layout Shift |
| **Accessibility** | **100 / 100** | **100 / 100** | Full WCAG AA/AAA compliance, 7:1 contrast ratios |
| **Best Practices** | **100 / 100** | **100 / 100** | Modern security headers, HTTPS, zero deprecations |
| **SEO** | **100 / 100** | **100 / 100** | JSON-LD Schema, Google Search Console verification |

### Optimization & Motion Highlights
- **Zero Reflow Stacking:** Refined `SpatialStack` 3D card deck using `transform-gpu` and `will-change-transform` for fluid 60fps mobile scrolling without layout thrashing.
- **Quantitative Lighthouse Auditing:** Embedded audit metrics panel on Layer 04 highlighting verified 100/100 performance, 100/100 accessibility, sub-0.8s LCP, and zero CLS.
- **Hardware-Accelerated Motion:** GPU-accelerated cubic-bezier curves (`cubic-bezier(0.16, 1, 0.3, 1)`), smooth entrance keyframes (`fadeIn`, `slideUp`, `scaleUp`), and silky `.hover-elevate` physical micro-interactions.
- **Harmonized Vertical Rhythm:** Responsive section padding (`py-14 sm:py-20 lg:py-24`) across all studio routes eliminating abrupt dead whitespace on mobile viewports.
- **Responsive Package Heading:** Package titles wrap naturally on narrow viewports instead of overflowing; fluid type scales from mobile to desktop.
- **Viewport-Aware Reveals:** Restrained 3D perspective reveals activate only above 640px; compact layouts use lighter opacity and vertical motion to prevent horizontal overflow.
- **Smooth Native Scrolling:** Touch devices retain native momentum scrolling while anchor and programmatic scrolling honor smooth-scroll preferences; reduced-motion settings disable decorative motion.
- **Reading Progress & Route Motion:** A lightweight, frame-scheduled top progress indicator follows page scroll; route changes use a short fade-and-rise transition.
- **Responsive Verification:** Check the homepage and package page at 320px, 375px, tablet, and desktop widths, including reduced-motion mode.
- **Strict Color Contrast:** All body, badge, and muted UI text calibrated to > 4.5:1 contrast ratio against `#050505` backgrounds.
- **Hierarchical Heading Order:** Clean semantic `h1` &rarr; `h2` &rarr; `h3` heading hierarchy across all page sections and the global footer.
- **Instant Touch Feedback:** `-webkit-tap-highlight-color: transparent` and haptic-like scale transitions (`active:scale-95`) for mobile navigation docks.

---

## 2. Brand & Design Philosophy

ShivamWebDesigns operates on a strict **60-30-10 Monochromatic Design System** grounded in classical Swiss typography:

- **60% Dominant Canvas (Black `#080808`):** Primary page backgrounds, hero sections, navigation, footer, modals, and major dark surfaces behind the shooting-star `Ambient3DStage`.
- **30% Secondary Structure (White `#FFFFFF`):** High-contrast primary typography, headings, primary CTAs, selected cards, and active indicators.
- **10% Accent (Grey `#777777`):** Subtle borders, dividers, secondary copy, muted labels, and hover/focus highlights (with `#FACC15` yellow reserved strictly for review stars).
- **Zero Slop:** No gratuitous purple gradients, no fake counters or inflated vanity metrics, no generic AI-generated templates.
- **Micro-Interactions:** Subtle, high-framerate animations and physics-driven 3D transforms that enhance readability rather than distract.
- **Engineered Performance:** Sub-second Core Web Vitals, fully responsive across mobile, tablet, and desktop viewports.

---

## 3. Site Map & Application Routes

| Route | File Location | Purpose & Features |
| :--- | :--- | :--- |
| **`/`** | `app/page.tsx` | **Agency Flagship Home:** Edge-to-edge monochrome hero, edge-to-edge **Working Steps** card window (`WorkingProcess`), **Projects** showcase (`FeaturedProjects`), transparent `PackagesSection`, full-colour `FounderPreview`, 3-card `LiveReviewsSection`, and `InquiryCTA` with integrated scroll-scrub manifesto animation. |
| **`/projects`** | `app/projects/page.tsx` &amp; `app/projects/[slug]/page.tsx` | **Projects &amp; Case Studies:** Live production showcase (featuring **AnimeSenpai**) with dedicated `/projects/[slug]` detail pages (`← More projects` back navigation, stack &amp; infrastructure breakdown, and live links). |
| **`/start-project`** | `app/start-project/page.tsx` | **Start a Project:** Direct project brief intake paired with the **Standards across every build** 4-card breakdown and centered **Check Packages** CTA. |
| **`/contact`** | `app/contact/page.tsx` | **Contact Studio:** Direct studio contact hub featuring Email, WhatsApp/Phone, LinkedIn/Instagram/GitHub/3D Card channels, `ContactPage` JSON-LD, and the enquiry form. |
| **`/packages`** | `app/packages/page.tsx` &amp; `public/packages.html` | **Packages &amp; Pricing:** Fixed-price tiers (Starter ₹999, Growth ₹1,999, Pro ₹2,999), unbundled modular add-ons (₹199–₹599/mo), **`NEWDOMAIN` (40% off Launch Offer)**, **`WELCOME20` (20% Scratch Card)**, **`REVIEW10` (10% Review Reward)**, 10 direct-answer AEO FAQs, and dual dispatch to WhatsApp and studio admin. |
| **`/pricing`** | `app/packages/page.tsx` | Native rewrite alias to `/packages`. |
| **`/founder`** | `app/founder/page.tsx` | **Founder Profile:** Direct collaboration model with Shivam Purohit, engineering principles, and verified founder channels (`ProfilePage` JSON-LD). |
| **`/search`** | `app/search/page.tsx` | **Studio Search:** Instant `?q=` search across Packages, Add-ons, Promos (`NEWDOMAIN`, `WELCOME20`, `REVIEW10`), Projects (`AnimeSenpai`), FAQs, and studio routes (`SearchAction` + `opensearch.xml`). |
| **`/about`** | `app/about/page.tsx` | **About the Studio:** Origin narrative, mission/vision bento grid, operating principles, and `AboutPage` JSON-LD. |
| **`/reviews`** | `app/reviews/page.tsx` | **Client Reviews Hub:** Full review submission form (with centered yellow stars, `Publish your review` CTA, and 10% `REVIEW10` cart discount) alongside all published client review messages. |
| **`/businesscard`** | `public/businesscard.html` | **Spatial 3D Digital Business Card:** Gyroscope- and drag-enabled 3D physical card simulation, vCard 3.0 generation (`Add to Contacts`), Web Share API, and `shivamwebdesigns.online` QR download. |
| **`/license`** | `app/license/page.tsx` | **Legal Documentation & License Hub:** Consolidated dark mode legal architecture combining the **MIT License**, **Privacy Policy**, and **Terms of Service** with interactive tab switching. Linked in global footer as **Legal Documentation**. |
| **`/privacy`** | `app/privacy/page.tsx` | **Privacy Policy:** Minimal data collection disclosures, Google AdSense / DART cookie opt-out links, DPDP Act 2023, and GDPR compliance. |
| **`/terms`** | `app/terms/page.tsx` | **Terms of Service:** Direct studio engagement terms, milestone delivery schedule, 100% IP transfer upon settlement, and 30-day warranty. |

---

## 4. Engineering & Architectural Documentation Suite

Authoritative GitHub engineering specifications maintained under [`docs/`](docs/):

| Document | File Path | Focus & Architectural Scope |
| :--- | :--- | :--- |
| **Product Requirements Document (PRD)** | [`docs/PRD.md`](docs/PRD.md) | Studio vision, target personas, problem statements, commercial tier models (₹999/₹1,999/₹2,999), functional feature matrix, and KPIs. |
| **Technical Architecture Document (TAD)** | [`docs/TECHNICAL_ARCHITECTURE.md`](docs/TECHNICAL_ARCHITECTURE.md) | Next.js 15 App Router architecture, hybrid SSG/Edge topology, dual-dispatch pipeline, service worker caching (`swd-cache-v4`), and zero-bloat hydration. |
| **Security & Access Control Document (SAD)** | [`docs/SECURITY_AND_ACCESS.md`](docs/SECURITY_AND_ACCESS.md) | Threat modeling, Google OAuth 2.0 owner allowlist, zero client secrets policy, edge security headers, and DPDP Act 2023 / GDPR compliance. |
| **Frontend Specification (FES)** | [`docs/FRONTEND_SPECIFICATION.md`](docs/FRONTEND_SPECIFICATION.md) | Dark Luxury Minimalism tokens, typography metrics (Inter/JetBrains Mono), 3D spatial Euler physics, and WCAG 2.1 AA accessibility contracts. |
| **Features Ticket List (FTL)** | [`docs/FEATURES_TICKET_LIST.md`](docs/FEATURES_TICKET_LIST.md) | 18 production engineering tickets across 6 epics with acceptance criteria, priority tags (P0/P1), and verification commands. |
| **Design System Guidelines** | [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | Monochromatic color scales, spacing rhythm, 3D card textures, and accessible UI component tokens. |
| **API Contracts & Protocols** | [`docs/API.md`](docs/API.md) | Edge routing protocols, serverless payload schemas, vCard 3.0 specification, and WhatsApp markdown message formatting. |
| **Testing & Quality Assurance** | [`docs/TESTING.md`](docs/TESTING.md) | Quality verification scripts, Lighthouse thresholds, responsive testing matrix, and Definition of Done. |

---

## 5. UI Components & Interaction Features

- **Header & Mobile Ergonomics (`components/Navbar.tsx`):**
  - **Bespoke SWD Monogram (`/assets/swd-monogram.png`):** High-definition transparent RGBA monogram mark engineered with mathematical alpha transparency and 100% white luminance curve. Seamlessly blends into transparent hero states, sticky frosted-glass headers (`bg-neutral-950/85 backdrop-blur-xl`), and dark footer canvases with zero letterbox edges or black box artifacts.
  - **Brand Logotype & Monogram Symbol Integration:** High-definition transparent RGBA monogram symbol paired with crisp typographic brand lettering (`ShivamWebDesigns • Web Agency`) in the header, delivering seamless recognition and pristine visual balance across both mobile and desktop viewports.
  - **Clean Mobile Action Cluster:** Removed the separate standalone cart button from the mobile header to prevent visual congestion and collision with the brand logotype. Mobile header features the crisp Inquire CTA alongside an intelligent Three Lines (hamburger) button.
  - **Three Lines (Hamburger) Trigger with Live Order Badging:** The mobile Three Lines button (`☰`) features a live numeric pill badge displaying current item count whenever items are added to the order.
  - **Streamlined Studio Navigation:** Standard website pages rely exclusively on the clean brand monogram logo, mobile bottom dock (`MobileDock`: `Home`, `Projects`, `Packages`, `Contact`, `SWD AI` opening **ShivamWebDesigns AI**), and three-lines menu, reserving the dedicated Back button strictly for the standalone 3D digital business card (`/businesscard`) to return to the studio flagship.
  - **"Your Orders" Embedded in Three Lines Navigation Menu:** Inside the mobile navigation drawer, "Your Orders" occupies the top flagship position with real-time item count and order total (`₹X,XXX`) displayed prominently on the right side. Tapping it closes the menu and smoothly slides open the "Your Orders" spec drawer.
  - **Desktop Navigation Micro-Interactions:** Rounded navigation pills with smooth background transitions, active route badges, dedicated Cart button with live counter pill, and an elevated "Start a Project" CTA with hover offset animation.
  - **Footer Monogram & Legal Integration (`components/Footer.tsx`):** Identical transparent HD monogram mark with calibrated clear space, expanded studio positioning statement, accessible focus rings, and a consolidated **Legal Documentation** link.
  - **Cookies Consent Banner (`components/CookieConsent.tsx`):** Minimalist single-row Graphite notice bar (`Accept`) with direct link to `/privacy` explaining essential storage, analytics, and personalized ads, hidden on `/projects` routes.
- **Closing Manifesto & CTA (`components/InquiryCTA.tsx`):**
  - **Word-by-Word Scroll Reveal:** Dynamically reveals *"No templates. No page builders. No bloat. Just hand-built, lightning-fast websites that turn visitors into clients worth keeping."* via `requestAnimationFrame` lerp tracking inside a framed monochromatic card, paired with `Start a Project` and `Chat on WhatsApp` CTAs. Respects `prefers-reduced-motion`.
- **Packages & Fixed Pricing Architecture (`/packages`, `/pricing`, & Embedded on `/`):**
  - **Global Live Screen Cart Architecture (`components/GlobalCart.tsx`):** Mounted globally in root layout (`app/layout.tsx`), "Your Orders" drawer panel is live across every route on the platform (Home, Packages, Projects, About, Founder, Reviews, Contact). Toggling packages or add-ons immediately synchronizes the global cart across all tabs and routes in real time via localStorage (`swd-cart`) and custom browser events.

  - **Mobile-Elevated Dock Alignment:**
    - On mobile viewports, the widget is anchored at `bottom-20 left-3 right-3` (`80px` from bottom), perfectly clearing the mobile navigation dock (`MobileDock`, `bottom-0`, height ~56px) with zero overlapping or blocked touch targets.
  - **Widget Action Buttons:** Equipped with two high-contrast action triggers:
    1. **"View Cart"**: Opens the dedicated "Your Orders" drawer panel.
    2. **"Inquire"**: Direct checkout with contact validation and dual WhatsApp / studio API dispatch.
  - **Dedicated "Your Cart" Window Modal:** Accessible from both the floating widget and the header navigation Cart button. Features an elegant right-side slide-in drawer panel (enters from the right edge, page background visible and interactive behind it), a background scroll lock on both `<html>` and `<body>` (`position: fixed` with scroll-position restore on close, iOS Safari safe), and a tall full-height internally scrollable container (`flex-1 min-h-0 overflow-y-auto overscroll-contain`, with `data-lenis-prevent` and wheel/touch isolation so smooth-scroll libraries cannot capture the drawer's scrolling). Only the drawer body scrolls while the page behind stays visible and locked, so every field in **Your Details** stays reachable on short screens and with the mobile keyboard open:
    - **Header Controls:** Real-time item count pill, a prominent **"Clear Cart"** button (which discards all items, empties the local DB, closes the window, and removes the floating widget), and a close button.
    - **Itemized Breakdown:** Package card and individual modular add-on rows with active `+` / `−` quantity counters and `✕` delete buttons.
    - **Client Contact Form & Autofill (`Your Details`):** Name, fixed `+91 XXXXX XXXXX` Phone/WhatsApp (`lib/phone.ts`), Email, and optional Website URL with browser autofill support (`<form autoComplete="on">`), instant validation, and persistent Local DB auto-saving (`swd-client-profile`).
    - **Single-Use Promo Code System (`NEWDOMAIN` / `WELCOME20` / `REVIEW10`):** Positioned cleanly after `Your Details` in both the global **Your Orders** drawer (`components/GlobalCart.tsx`) and `/orders` (`app/orders/page.tsx`). Strictly enforces **one promo code per order** and **one-time use** via `localStorage` (`swd-used-coupons`) plus server-side `/api/coupons/validate` validation: **`NEWDOMAIN`** (40% off new domain giveaway on existing or first websites via `OffersShowcase`), **`WELCOME20`** (20% off via `WelcomeScratchCard`), and **`REVIEW10`** (10% off after submitting a review).
    - **Post-Order Review Action (`components/OrderStatusModal.tsx`):** Streamlined confirmation modal featuring a **Share your review** CTA linking to `/reviews#write-review`.
    - **Explicit Arithmetic Breakdown:** Clear order math (`Package` + `+ Add-ons` − `Promo Code` = `Total Amount`).
    - **Sticky Action Bar:** Real-time payable summary and high-priority **"Send Cart on WhatsApp"** checkout action.
  - **Unconstrained Full-Width Main Layout:** Removed the cramped inline sidebar cart that previously compressed package cards when items were selected. The 3 package tiers permanently occupy an expansive 3-column grid (`grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8`) with full-width modular add-ons and FAQ accordion on both desktop and mobile viewports.
- **The 3D Architecture Stack & Interactive Physics (`components/SpatialStack.tsx`):**
  - **Interactive 3D Miniature Physics:** Hardware-accelerated CSS 3D business card preview responding to pointer and touch gestures. Moving the cursor or dragging across the preview tilts the card in real-time Euler angles (`rotateX`, `rotateY`), displaying live telemetry (`ROTATION: [R_x, R_y]`). Resumes autonomous floating keyframe physics (`cardFloat3D`) when idle.
  - **Mobile Sticky Deck Optimization:** Sticky card top offsets calibrated to `top: calc(clamp(56px, 8vw, 76px) + ${(layer.index - 1) * 12}px)` to prevent sticky cards from obscuring mobile headers during deep section scrolling.
  - **Standardized Container Gutters:** Balanced `px-5 sm:px-10 lg:px-14` horizontal gutters across core section containers (`WorkingProcess`, `FeaturedProjects`, `FounderPreview`, `PackagesSection`, `Hero`) for uniform mobile reading flow.
  - **Persistent Local DB Storage:** Dual-layer browser persistence (`swd-client-profile` & `swd-cart`) that permanently remembers and auto-fills client inputs (Full Name, Email Address, Phone Number, and Existing Website Link) across sessions, page reloads, and tab closures.
  - **Fixed-Price Tiers (*9 Flagship Pricing):** Starter (₹999 &bull; digital profile page), Growth (₹1,999 &bull; one-page website with inquiry form and basic SEO), Pro (₹2,999 &bull; multi-page architecture up to 3 pages with analytics, speed tuning, and edge indexing).
  - **Refined Packages Positioning & Header:** Clean editorial headline **"Website packages starting at ₹999"** and transparent description without noisy eyebrow banners above the tiers deck.
  - **Unbundled Modular Add-ons:** Clean add-on list following the `*9` pattern — Subdomain setup (₹299 &bull; free with Pro), Logo design (₹199), Copywriting (₹399/page), Extra revisions (₹399), Extra page (₹599), and Monthly maintenance (₹599/month).
  - **10% Review Reward Offer Engine (`components/OffersShowcase.tsx` &amp; `lib/review-discount.ts`):** Clients leaving a verified review with fillable Name &amp; Email ID unlock an automatic **10% Discount (`REVIEW10`)** synced to both Firestore (visible in `/admin`) and the global `GlobalCart` breakdown (`subtotal - 10%`), with interactive animated 3D holo-pass offers.
  - **Calibrated Vertical Spacing:** Normalized section boundary padding between `02 // THE 3D ARCHITECTURE STACK` and `03 // PRODUCTION AUDIT STANDARD` (`pb-4 sm:pb-6` on stacking container and `pt-10 sm:pt-14` on audit section), eliminating void whitespace gaps on mobile and desktop.
  - **Order Review Modal & Dual-Dispatch Submissions:** Cart orders trigger an animated status modal with loading spinner ("Reviewing Your Order…"), direct WhatsApp dispatch with popup blocker fallback button, 24–48h review notice, social channel access, and background Firestore admin logging. The modal uses the same `<html>` + `<body>` scroll lock, and its card scrolls independently (`overscroll-contain`) so the page behind never moves.
  - **Sub-Second Load Speed & Core Web Vitals Architecture:**
    - **Zero Initial Bloat via Lazy Client Overlays (`components/ClientOverlays.tsx`):** All client-only modals, drawers, toasts, and background listeners (`GlobalCart`, `BackToTop`, `SwdAiAssistant`, `OrderSuccessToast`, `ServiceWorkerRegister`, and `CookieConsent`) are split into a dedicated dynamic client module with `ssr: false`. This frees the server-rendered HTML and initial hydration payload from non-critical JavaScript.
    - **Zero-Byte Mobile Lenis Inertia:** Replaced static Lenis import with conditional client-side dynamic import (`import('lenis')`). Mobile touch devices use 100% native 120Hz ProMotion scrolling without downloading or parsing the Lenis library.
    - **Instant Sub-Second LCP Guarantee:** Excluded `#hero` from the IntersectionObserver scroll-reveal queue, enforcing immediate 100% opacity (`#hero { opacity: 1 !important; transform: none !important; }`) and instant text visibility (`ScrollTextReveal`) so Largest Contentful Paint completes without animation delay.
    - **Self-Hosted Font Fallback Metrics:** Pinned `preload: true` with system font fallbacks (`system-ui` and `ui-monospace`) across Next.js Google Fonts (`Inter`, `JetBrains_Mono`), eliminating Cumulative Layout Shift (CLS) and FOIT (Flash of Invisible Text).
    - **Next.js 15 Compiler Tuning (`next.config.ts`):** Enabled `optimizePackageImports` across `lucide-react`, `clsx`, and `tailwind-merge`, stripped production `console.log` statements via `compiler.removeConsole`, disabled production source maps, and configured immutable HTTP caching (`Cache-Control: public, max-age=31536000, immutable`) for `/_next/static/` and `/assets/`.
    - **Service Worker Cache v3 (`sw.js`):** Upgraded offline cache with instant cache-first handling for WebP (`.webp`) and modern font assets (`.woff2`).
  - **Dual-Mode Interactive Orders Drawer ("Your Orders"):**
    - Seamless sliding order drawer accessible globally from navbar and mobile menu.
    - **100% Native Unblocked Scrolling Engine:** Eradicated blocking custom wheel/touch listeners and destructive `position: fixed` body locks on touch devices. Replaced with pure native hardware-accelerated scrolling (`overflow-y: auto`, `-webkit-overflow-scrolling: touch`, `touch-action: pan-y`, `overscroll-behavior: contain`), pausing Lenis smooth scrolling (`lenis.stop()`) on drawer mount, and non-destructive `body { overflow: hidden }` scroll locking so macOS Safari trackpad momentum, mouse wheel, and iOS 120Hz ProMotion touch scrolling work flawlessly.
    - **Ergonomic Responsive Details Form:** Arranged client profile fields in a space-efficient 2-column grid (`sm:grid-cols-2`) on desktop so Full Name and Phone/WhatsApp sit side-by-side with Email directly below, ensuring all vital contact fields are instantly visible above the fold on standard laptop screens.
    - **Visible Luxury Drawer Scrollbar:** High-contrast minimal dark scrollbar (`.drawer-scrollbar`) with styled track and thumb, permanently visible and draggable across macOS Safari, Chrome, Edge, and Firefox.
    - **Floating Scroll Helper Pill:** Real-time clearance observer detecting scrollable overflow; dynamically surfaces a frosted floating pill button (*"Scroll down for details ▾"*) positioned directly above the fixed footer that auto-scrolls down smoothly on click and fades away once bottom fields are reached.
    - **Focus Auto-Alignment & Validation Navigation:** All client profile fields auto-scroll into view upon focus and advance cleanly via the `Enter` key. Inquire button validation automatically scrolls to and focuses the first missing required field (Name, Phone, or Email).
  - **Comprehensive Form Autofill Standardization:**
    - Full HTML5 autofill compliance across the Orders Drawer (`GlobalCart.tsx`), Contact Form (`app/contact/page.tsx`), and Project Brief (`app/start-project/page.tsx`).
    - Semantic `autoComplete` attributes (`name`, `email`, `tel`, `url`, `organization`), `inputMode` (`text`, `email`, `tel`, `url`), and explicit `htmlFor`/`id` labels to trigger iOS QuickType and Android AutoFill suggestions instantly.
  - **Mobile 3D Touch Physics & Gyroscope Motion:**
    - Integrated multi-touch pointer capture (`setPointerCapture`, `onPointerMove`, `onPointerUp`) in `SpatialStack.tsx` for silky mobile card drag and tilt.
    - Device orientation gyroscope sensor listener (`deviceorientation`) translating physical smartphone Euler angles (`beta`, `gamma`) into real-time 3D card tilt across both the main stack and standalone business card pages.
  - **iPhone Standalone PWA Architecture ("Open as Web App"):**
    - Dynamic Island & notch collision resolution via `paddingTop: 'max(0.85rem, env(safe-area-inset-top, 0px))'` on `Navbar.tsx`, keeping top navigation, actions, and logos unobstructed.
    - Standalone iOS link breakout trap (`window.navigator.standalone`) preventing internal clicks from launching Safari and keeping the app inside its native container.
    - Extended PWA manifest scope (`"scope": "/"`, `"id": "/"`, `"orientation": "any"`).
  - **Global URL Order State Notifications (`?order=success` & `?order=cancel`):**
    - `/?order=success`: Shows a sleek emerald-green notification banner stating *"Your order was placed successfully! Wait for 24–48 hours, we'll be reaching out soon"* with a **Buy Again** button.
    - `/?order=cancel`: Shows a sleek crimson-red notification banner stating *"Your order was cancelled successfully"* with a **See Your Cart** button.
  - **Full Layout Parity:** Packages is now a native App Router page (`app/packages/page.tsx`) with the unified `<Navbar />`, `<Footer />`, and `<MobileDock />`, perfectly matching the rest of the studio.
  - **Enhanced FAQ Accordion:** Clean, accessible disclosure cards with silky smooth rotation indicators (`rotate-180`) and animated fade-in disclosure (`animate-fade-in`).
  - **Silky Spring Animations & Micro-Interactions:** Built with Apple/iOS standard spring physics (`cubic-bezier(0.16, 1, 0.3, 1)`) for card lift, drawer entrance, and state transitions, operating strictly with GPU acceleration (`transform-gpu`, `translate3d`).
  - **Interactive Performance Inspection:** Built-in dual-mode inspection on the 3D Architecture Stack allowing visitors to toggle between the 7-Step Mobile Core Web Vitals protocol and quantitative Lighthouse audit metrics.
- **Projects & Case Studies (`/projects`, `/projects/[slug]` & Homepage):**
  - **Production Case Studies (`components/FeaturedProjects.tsx`):** Showcases live production builds starting with **AnimeSenpai** (`https://www.animesenpai.online`) alongside dedicated `/projects/[slug]` engineering breakdowns, stack highlights, and direct preview links.
- **On-Site Studio Search & OpenSearch (`components/SiteSearch.tsx`, `app/search/page.tsx`, `public/opensearch.xml`):**
  - **Instant Studio Search (`/search`):** Filter across website packages, modular add-ons, promo codes (`NEWDOMAIN`, `WELCOME20`, `REVIEW10`), projects, 10 direct-answer FAQs, and studio routes with `?q=` URL synchronization, keyboard `/` shortcut, and browser OpenSearch descriptor support (`public/opensearch.xml`).
- **Inquiry CTA Trust Bar (`components/InquiryCTA.tsx`):**
  - Responsive inline trust pillars (`Direct Founder Access / Zero Outsourcing / Fixed Price Sprints / Sub-Second Performance`) with responsive separators avoiding awkward line wrapping on mobile.
- **Global Back-to-Top Button (`components/BackToTop.tsx`):** Unobtrusive floating control with passive scroll detection (`scrollY > 300`), smooth window scrolling, frosted dark glass styling (`bg-neutral-900/90 backdrop-blur-md`), and mobile dock offset.
- **Browser Tab & Taskbar Branding:**
  - Simplified titles: `Page | ShivamWebDesigns` (`Home | ShivamWebDesigns`, etc.).
  - Multi-resolution `favicon.ico` containing 16×16, 32×32, 48×48, and 256×256 layers.
  - Dedicated PNG favicons (`16x16`, `32x32`, `48x48`, `180x180`, `512x512`) with active cache-busting queries (`?v=5`).
  - Native Next.js App Router icon routes: `/icon.png` and `/apple-icon.png`.
- **Spatial 3D Business Card & Standalone iOS Web Clip Architecture (`/businesscard`):**
  - **iOS Standalone PWA Optimization:** Fully optimized for Apple "Add to Home Screen" (`apple-mobile-web-app-capable: yes`, `display: standalone`). Uses calibrated dynamic safe-area insets (`env(safe-area-inset-top)` & `env(safe-area-inset-bottom)`), eliminating status bar overlap and preventing the iPhone home indicator bar from clipping action buttons or instruction hints.
  - **Adaptive Card & Control Scaling:** Auto-calibrates portrait card dimensions (`--ch: max(250px, min(395px, ...))`) and control button heights (`min-height: 40px`, compact gutters) ensuring the entire 3D card, Flip control, Add to Contacts, Share Card, QR Code modal trigger, and swipe hint comfortably fit in a single viewport across all iPhone screen sizes (from iPhone SE up to iPhone 16 Pro Max).
  - **Native Momentum Touch Scroll:** Equipped with `-webkit-overflow-scrolling: touch` and `overflow-y: auto`, enabling natural smooth scrolling if device keyboard or landscape orientation restricts viewport height.
  - **Pure CSS 3D Transform Matrix:** Interactive 360-degree rotation, lighting reflections, gyroscope responsiveness, vCard 3.0 generation, and **Share Card** high-resolution vertical portrait PNG combining both card sides for instant client outreach.
- **Enhanced Search, SEO & Knowledge Graph Architecture:**
  - **Schema.org Rich Results & Sitelinks:** Unified JSON-LD `@graph` integrating `WebSite` (with `SearchAction` `/search?q={search_term_string}`), `WebPage` + `SpeakableSpecification`, `ProfessionalService` (Gujarat, India `PostalAddress` & `ContactPoint`), `Person` (Founder), `SoftwareApplication` (`ShivamWebDesigns AI`), `HowTo`, `SiteNavigationElement`, `OfferCatalog`, `FAQPage`, and per-route `BreadcrumbList` / `AboutPage` / `ProfilePage` / `CollectionPage` / `ContactPage`.
  - **Multi-Surface Search Coverage:** Combines Technical, On-Page, Local, International (`hreflang`), Image Sitemap (`<image:image>`), Voice/AEO (`[data-speakable="true"]`), GEO/LLMO (`llms.txt` & `llms-full.txt`), AIO/GAIO, SXO, and Search Everywhere crawler rules (`robots.ts`, `robots.txt`, `opensearch.xml`).
- **Live Client Reviews & Real-Time Endorsement Engine (`components/LiveReviewsSection.tsx` & `/about`):**
  - **Strategic Placement on `/about`:** Embedded cleanly between section `05 // Leadership` and the bottom `InquiryCTA` to maximize conversion authority and social proof.
  - **60-30-10 Color Execution:** 60% Deep Black canvas, 30% Stark White quotes and client names, and 10% Emerald Green (`text-emerald-400`) glowing star ratings, verified badges, and live telemetry pulses.
  - **Real-Time Synchronization:** Polls `/api/reviews` every 4.5 seconds and listens to client-side `swd-review-submitted` events for instantaneous review updates without page refresh.
  - **Smooth Horizontal Carousel:** Responsive track with native momentum swiping, scroll snapping, left/right directional arrow buttons, and mobile swipe indicator.
  - **Post-Order Review Integration (`components/OrderStatusModal.tsx`):** Prompts clients directly upon successful checkout to rate their experience with 1–5 stars and submit live reviews.
  - **Admin Review Moderation & Deletion (`app/admin/page.tsx` & `/api/admin/reviews`):** Authenticated administrative controls allowing studio owners to review submissions (including private reviewer Email ID and unlocked 10% `REVIEW10` discount badge), inspect rating metrics, and permanently delete unwanted reviews from both Firestore and the live site.
- **Graphite Craft & Unslop UI Architecture (`components/ui/Spatial3DCard.tsx`, `components/SpatialStack.tsx`, &amp; `Ambient3DStage.tsx`):**
  - **Unslopped Surface & Typography Discipline:** Audited against [`unslop`](https://github.com/heydamir/unslop) by Damir Sokolovsky (`@heydamir`, CC BY 4.0) — unified graphite surface ramp (`#0f0f10` canvas, `#141415` alternate bands, `#19191b` cards, `#232325` raised surfaces), crisp `border-white/[0.08]` hairlines, calm `font-medium` hierarchy, sentence-case eyebrows, `tabular-nums`, and `#34d399` emerald accent without decorative glow blobs or conic neon spinners.
  - **120fps Hardware-Composited 3D Tilt:** Calibrated Euler pointer tilt (`--rx`, `--ry`, `--mx`, `--my` updated directly on DOM refs with `cubic-bezier(0.22, 1, 0.36, 1)`) with subtle specular sheen across showcase, services, packages, offers, founder, and review cards at 0KB WebGL overhead.
  - **Interactive Client Showcase & Reputation Studio (`components/SpatialStack.tsx`):** Replaces generic developer layers with a 3-mode interactive proof explorer (`Brand Flagship`, `3D Digital Card`, `Conversion Funnel`) letting prospective clients switch between live desktop flagship mockups, a draggable 3D metallic business card (`SWD`), and mobile conversion metrics before commissioning.
  - **Hero Clarity & Conversion Focus (`components/Hero.tsx` &amp; `components/FeaturedProjects.tsx`):** Removed decorative floating eyebrow badges in favor of direct commercial positioning, concrete performance benchmarks (`<1.0s`, `98+`, `60 fps`, `100%`), and trust-focused production proof linking to client endorsements and transparent studio pricing.
  - **Proprietary Vector Symbol Library (`components/ui/StudioSymbols.tsx`) &amp; Centered Review UX:** Replaced generic third-party icon dependencies across core UI, navigation, packages, modals, and mobile dock with bespoke 1.5px architectural SVGs built exclusively for ShivamWebDesigns. Centered the interactive 5-star selector (`StarRadioRating`), review summary stars, "Write a review" button layout, modal/form inputs (`>=16px` mobile font-size to prevent iOS Safari zoom), and `44px+` touch targets across desktop and mobile viewports.
- **ShivamWebDesigns AI Assistant (`components/SwdAiAssistant.tsx`, `lib/swd-ai.ts`, `app/api/chat/route.ts`):**
  - **Work-Only Chat & Voice Assistant:** Answers questions strictly about ShivamWebDesigns work—packages, add-ons, projects, 3D business card, discounts, and booking—while refusing personal, off-topic, and prompt-injection queries.
  - **Hybrid Engine & Optional Cloud LLMs:** Uses a built-in deterministic studio knowledge engine out of the box and automatically upgrades when `GEMINI_API_KEY` or `OPENAI_API_KEY` is configured on the server.
  - **Voice Chat Support:** Built-in browser `SpeechRecognition` mic input and `speechSynthesis` spoken replies directly from the composer, launched via the desktop floating button (`bottom-8 left-8`) or the `SWD AI` slot in `MobileDock`.
  - **5-Hour Sliding-Window Rate Limit:** Enforces **15 requests per 5 hours** per client IP via `evaluateRateLimit` in `lib/rate-limit.ts`, returning HTTP `429` with `Retry-After` and `X-RateLimit-*` headers.
- **GitHub Repository Social Media Preview:** Dedicated 1280×640px custom social preview asset at [public/assets/github-social-preview.png](public/assets/github-social-preview.png) matching GitHub's recommended 2:1 aspect ratio, featuring the SWD monogram mark, monochrome Swiss framing, live tech stack badges, and automated regeneration via `node scripts/generate-social-preview.mjs`.

---

## 6. Strict Identity Separation Protocol

To preserve operational professionalism, company channels and personal founder credentials are strictly separated:

### Studio Channels (ShivamWebDesigns)
- **Website:** [https://shivamwebdesigns.online](https://shivamwebdesigns.online)
- **Business Card:** [https://shivamwebdesigns.online/businesscard](https://shivamwebdesigns.online/businesscard)
- **GitHub:** [https://github.com/shivamwebdesigns](https://github.com/shivamwebdesigns)
- **LinkedIn:** [https://www.linkedin.com/company/shivamwebdesigns/](https://www.linkedin.com/company/shivamwebdesigns/)
- **Instagram:** [https://www.instagram.com/shivamwebdesigns/](https://www.instagram.com/shivamwebdesigns/)
- **Email:** `shivamwebdesigns23@gmail.com`

### Founder Channels (Shivam Purohit)
- **Public Title:** Founder &amp; CEO of ShivamWebDesigns
- **LinkedIn:** [https://www.linkedin.com/in/purohitbhgyesh?utm_source=share_via&utm_content=profile&utm_medium=member_ios](https://www.linkedin.com/in/purohitbhgyesh?utm_source=share_via&utm_content=profile&utm_medium=member_ios)
- **GitHub:** [https://github.com/PurohitBhagyesh](https://github.com/PurohitBhagyesh)
- **Instagram:** [https://www.instagram.com/purohitshivam23/](https://www.instagram.com/purohitshivam23/)
- **WhatsApp:** [https://wa.me/917861965480?s=p](https://wa.me/917861965480?s=p)
- **Email:** `purohitunofficialbhagyesh@gmail.com`

*All global links are managed in [data/siteConfig.ts](data/siteConfig.ts) to guarantee centralized consistency.*

---

## 7. Technology Stack

- **Framework:** [Next.js 15](https://nextjs.org/) (App Router, React Server Components)
- **UI Library:** [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/) with custom typography and monochrome palette
- **Iconography:** Hand-crafted inline SVG icons & Lucide React
- **Email Dispatch:** [Resend](https://resend.com/) API integration
- **Hosting & Edge Routing:** [Vercel](https://vercel.com/) with edge caching and static prerendering
- **PWA & Offline:** Dual PWA Web Manifest architecture:
  - Studio Website (`site.webmanifest`): Standalone mobile web application with name `ShivamWebDesigns` (`SWD`) and crisp 512×512 / 180×180 maskable icons.
  - Digital Business Card (`businesscard.webmanifest`): Dedicated standalone card launcher named `SWD Card` with direct start URL `/businesscard` and custom icon set.
  - Offline Service Worker (`sw.js`) and cross-platform "Add to Home Screen" prompts (`IOSInstallPrompt.tsx`).
- **SEO (Technical, On-Page, Local, International, Image, Voice), AEO, GEO, LLMO, AIO/GAIO, SXO & Search Everywhere Optimization:** Configured for `https://shivamwebdesigns.online` with Google Search Console DNS TXT verification (`google-site-verification=ONplQImUSelTNhTgSSnep0MQPNXUMLPRvObAmuWHL8k`), `verification.google` metadata (`app/layout.tsx`), `google5fefb455a4f252a7.html`, `hreflang` regional alternates (`en-IN`, `en-US`, `x-default`), `alternateLocale` (`en_IN`, `en_GB`), edge `X-Robots-Tag: noindex, nofollow, noarchive` on `/admin`, `/orders`, and `/api/*`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, canonical `<link rel="alternate">` discovery for `/llms.txt` & `/llms-full.txt`, `<link rel="sitemap">`, `<link rel="search">` (`public/opensearch.xml`), `<link rel="author">`, IndieWeb `rel="me"`, WebSite `SearchAction` (`/search?q=`), `SiteNavigationElement`, Image Sitemap (`app/sitemap.ts` + `public/sitemap.xml` `<image:image>` tags), AI/AdSense/Social-crawler `robots.ts` & `robots.txt` (`Googlebot`, `GoogleOther`, `Mediapartners-Google`, `AdsBot-Google`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`, `ClaudeBot`, `Claude-Web`, `Claude-SearchBot`, `Google-Extended`, `Applebot`, `Applebot-Extended`, `DuckAssistBot`, `Meta-ExternalAgent`, `bingbot`, `LinkedInBot`, `Twitterbot`, `WhatsApp`, `Slackbot`, `Pinterest`), expanded JSON-LD `@graph` (`WebSite`, `WebPage` + `SpeakableSpecification`, `ProfessionalService` with `Gujarat, India` Local SEO `PostalAddress` & `ContactPoint`, `SoftwareApplication`, `HowTo`, `OfferCatalog`, `Person`, `FAQPage`), route-level `AboutPage`, `ProfilePage`, `CollectionPage`, `ContactPage`, `OrderAction`, & `BreadcrumbList` schemas (`lib/seo.ts`), and 10 direct-answer voice/snippet FAQs (`data/packages.ts`, `[data-speakable="true"]`).
- **Google AdSense Verification & Compliance:** Pre-configured `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7916799992208650" crossorigin="anonymous"></script>`, `google-adsense-account` metadata (`ca-pub-7916799992208650`), `public/ads.txt` (`google.com, pub-7916799992208650, DIRECT, f08c47fec0942fa0`), and explicit Google AdSense / DART cookie opt-out disclosures in `/privacy` (`components/LegalHub.tsx`, `public/privacy.html`).
- **Visual Craft & Asset Auditing (`unslop`):** UI, generated banners, social previews, Instagram slides, and project mockups audited against [`unslop`](https://github.com/heydamir/unslop) by Damir Sokolovsky ([`@heydamir`](https://x.com/heydamir), CC BY 4.0).

---

## 8. Local Development

### Prerequisites
- Node.js 18.18.0 or newer
- npm 9.0.0 or newer

### Installation

```bash
# Clone the repository
git clone https://github.com/shivamwebdesigns/Shivam-Web-Designs.git
cd Shivam-Web-Designs

# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` in your browser.

### Quality Verification & Production Build

```bash
# Type check without emitting files
npx tsc --noEmit

# Production build and static prerendering
npm run build
```

---

## 9. Changelog

### Changed & Improved
- **Zero-CLS First Paint, Agentic Browsing Accessibility & Copy Refinement (December 2026):**
  - **First-Paint CLS Elimination (`app/layout.tsx`, `components/Hero.tsx`, `components/ui/ScrollTextReveal.tsx`, `app/globals.css`, `components/LiveReviewsSection.tsx`):** Added inline critical reset CSS (`html,body{margin:0;padding:0;background-color:#080808;color:#ffffff;}`) inside `<head>` to prevent user-agent `8px` body margin shifts on cold load, removed initial font-weight reflow swaps and `translate3d` hero/page-enter movement (`immediate={true}` in `Hero`), and aligned review skeleton height (`min-h-[256px]`) — cutting throttled CLS from `0.5209` (`0.527` in PageSpeed) down to `0.0033`.
  - **PageSpeed Agentic Accessibility Tree (`components/CookieConsent.tsx`, `components/LiveReviewsSection.tsx`, `components/YourOrderPanel.tsx`):** Removed conflicting `role="dialog"` from `<aside aria-label="Cookie notice">`, converted `YourOrderPanel` modal container from `<aside>` to `<div>` with `role="dialog"`, and added `role="img"` to star rating badges (`aria-label`).
  - **Founder Intro Copy (`data/founder.ts`):** Rewrote `founderData.intro` in direct, zero-slop language (`"Founder, designer, and frontend engineer building fast, clean custom websites and interactive web products by hand—with zero templates or bloat."`).
- **Unified Search Architecture Upgrade — GEO, AEO, LLMO, AIO/GAIO, SXO & Search Everywhere Optimization (December 2026):**
  - **AEO & Voice / Snippet Direct Answers (`data/packages.ts`, `components/PackagesSection.tsx`, `components/Hero.tsx`, `components/FounderPreview.tsx`):** Expanded `FAQS` to 10 concise direct-answer Q&As covering exact India pricing (`₹999`/`₹1,999`/`₹2,999`), `NEWDOMAIN` 40% off pricing (`₹599`/`₹1,199`/`₹1,799`), delivery turnaround (`1–2`, `3–5`, `5–7` days), ownership, and founder leadership; added semantic `<h3>` FAQ headings and `[data-speakable="true"]` selectors linked to `SpeakableSpecification` in `app/layout.tsx`.
  - **GEO, LLMO & Entity Authority (`app/layout.tsx`, `public/llms.txt`, `public/llms-full.txt`, `website/llms*.txt`):** Added `<link rel="alternate" type="text/plain">` discovery for both `/llms.txt` and `/llms-full.txt`, expanded `ProfessionalService` (`disambiguatingDescription`, `knowsAbout`, verified `sameAs` citations), updated `/llms.txt` with concise LLM citation facts and `NEWDOMAIN` pricing, and added structured Entity Disambiguation, AEO Q&As, and Search Everywhere sections to `/llms-full.txt`.
  - **SXO & Multi-Page `BreadcrumbList` (`lib/seo.ts`, `app/packages/page.tsx`, `app/about/page.tsx`, `app/founder/page.tsx`, `app/projects/page.tsx`, `app/reviews/page.tsx`):** Added `buildBreadcrumbJsonLd()` and `BreadcrumbList` JSON-LD across core studio routes so search and AI visitors navigate cleanly into offers and conversion flows.
  - **On-Site Search, OpenSearch & Google Rich Results (`app/search/page.tsx`, `components/SiteSearch.tsx`, `public/opensearch.xml`, `app/layout.tsx`, `components/Footer.tsx`):** Added an interactive `/search` route (`?q=` query hydration + keyboard `/` focus) indexing Packages, Modular Add-ons, Promos (`NEWDOMAIN`, `WELCOME20`, `REVIEW10`), Projects (`AnimeSenpai`), FAQs, and Studio pages; added `WebSite.potentialAction` (`SearchAction`), `SiteNavigationElement` for Google Sitelinks, `public/opensearch.xml` (`<link rel="search">`), and a Footer `Search` discovery link.
  - **Local, International, Image, Technical & Route Schema SEO (`lib/seo.ts`, `app/layout.tsx`, `app/page.tsx`, `app/sitemap.ts`, `next.config.ts`, `website/index.html`, `public/businesscard.html`):** Added `hreflang` alternates (`en-IN`, `en-US`, `x-default`), `openGraph.alternateLocale`, Local SEO `PostalAddress` (`Gujarat`, `IN`) and `ContactPoint` in `ProfessionalService`, semantic route JSON-LD (`AboutPage`, `ProfilePage` + `og:type="profile"`, `CollectionPage` + `ItemList`, `ContactPage`, `OrderAction`, `BreadcrumbList` on legal/inner routes), Google Image Sitemap `<image:image>` entries across `app/sitemap.ts` & `public/sitemap.xml`, HTTP `X-Robots-Tag: noindex, nofollow, noarchive` on `/admin/*`, `/orders`, and `/api/*`, `X-Content-Type-Options` / `Referrer-Policy` headers, `<link rel="sitemap">` / `author` / `rel="me"`, and aligned static `index.html` verification & pricing metadata.
  - **Search Everywhere Crawler Matrix (`app/robots.ts`, `public/robots.txt`, `website/robots.txt`, `robots.txt`):** Expanded bot allowlists to cover AI search engines (`Perplexity-User`, `Claude-SearchBot`, `DuckAssistBot`, `Meta-ExternalAgent`, `GoogleOther`, `Applebot`) and social discovery crawlers (`LinkedInBot`, `Twitterbot`, `WhatsApp`, `Slackbot`, `Pinterest`).
- **Standard 4:5 Instagram Portrait Aspect Ratio (`1080×1350` / `2160×2700` 2x HD), 3D Launch Assets & Mobile Smoothness (December 2026):**
  - **4:5 Instagram Standard Format (`scripts/generate-instagram-posts.mjs`, `scripts/generate-ai-instagram-post.mjs`, `scripts/generate-newdomain-posters.mjs`, `scripts/generate-launch-social-3d.mjs`):** Updated all Instagram feed posts (`post-1`–`post-9`) to `1080×1350` (`4:5`, exported 2x HD at `2160×2700`) while keeping the 9:16 Story (`2160×3840`) and LinkedIn 1.91:1 graphic (`2400×1260`).
  - **Cart Promo Code Redesign (`components/GlobalCart.tsx`):** Rebuilt the Orders drawer promo code panel in Graphite (`#141415` / `#19191b`) with a shared validation helper (`applyCouponCode`), interactive voucher applied badge (`NEWDOMAIN` / `WELCOME20` / `REVIEW10` with instant savings readout), and 1-tap quick-apply buttons (`NEWDOMAIN · 40% off`, `WELCOME20 · 20% off`, and `/reviews#write-review`).
  - **3D Visual Depth & Perspective Motion (`components/ui/Ambient3DStage.tsx`, `components/ui/Spatial3DCard.tsx`, `components/Hero.tsx`, `components/PackagesSection.tsx`, `components/FeaturedProjects.tsx`, `app/globals.css`):** Upgraded `Ambient3DStage` with a multi-depth 3D parallax starfield and subtle perspective horizon grid, added a GPU-composited `.hero-3d-orbit` depth ring in `Hero`, enabled interactive `Spatial3DCard` Euler tilt across package and project showcase cards on desktop, and added subtle 3D perspective entrance reveals on fine pointers.
  - **Mobile Scroll Smoothness (`components/ScrollAnimationProvider.tsx`, `components/ui/Ambient3DStage.tsx`, `components/ui/Spatial3DCard.tsx`, `components/MobileDock.tsx`, `app/globals.css`):** Capped mobile canvas DPR at `1`, throttled background redraws and paused canvas trails during active touch swiping, bypassed pointer layout reads (`getBoundingClientRect`) on touch screens, kept revealed sections permanently visible (`unobserve` on intersect) to prevent iOS/Android flick flicker, swapped coarse-pointer `scroll-behavior` to native momentum scrolling, and eased mobile blur/transform costs.
  - **3D Instagram Carousel & LinkedIn Launch Assets (`scripts/generate-launch-social-3d.mjs`):** Added 2x HD (`1080×1350` 4:5 portrait / `2160×2700`) extruded 3D launch graphics with minimal macOS traffic-light window chrome celebrating `https://shivamwebdesigns.online/` and the `NEWDOMAIN` **40% off** giveaway ([post-8-newdomain-launch-3d.png](public/assets/instagram/post-8-newdomain-launch-3d.png), [post-9-newdomain-cart-3d.png](public/assets/instagram/post-9-newdomain-cart-3d.png), and [newdomain-40off-launch-3d.png](public/assets/linkedin/newdomain-40off-launch-3d.png)).
- **Full SEO Upgrade, Google AdSense Readiness, Legacy Domain Cleanup & Poster Spacing Fix (December 2026):**
  - **Google AdSense Compliance (`public/ads.txt`, `components/LegalHub.tsx`, `public/privacy.html`, `components/CookieConsent.tsx`, `app/robots.ts`):** Added `/ads.txt` (`google.com, pub-7916799992208650, DIRECT, f08c47fec0942fa0`), explicitly permitted `Mediapartners-Google`, `AdsBot-Google`, and `Googlebot` in `robots.ts` / `robots.txt`, updated `/privacy` & `privacy.html` with full Google AdSense & DART cookie disclosures + opt-out links (`adssettings.google.com` and `aboutads.info`), and linked the minimal cookie notice directly to `/privacy`.
  - **Full Technical & Route SEO (`app/layout.tsx`, `app/sitemap.ts`, `app/projects/[slug]/page.tsx`, all route layouts/pages):** Added `BreadcrumbList` & project `CreativeWork` JSON-LD schemas on case studies, `category` / `classification` metadata in `app/layout.tsx`, tailored keywords across `/about`, `/founder`, `/projects`, `/reviews`, `/contact`, `/start-project`, `/privacy`, `/terms`, `/license`, aligned canonical `${baseUrl}/` sitemap entries, and disallowed thin `/orders` indexing in `robots.txt`.
  - **Legacy Domain Cleanup & 3D Business Card QR Fix (`next.config.ts`, `public/businesscard.html`, `public/sw.js`, `website/assets/businesscard-share.png`, `website/brand-kit/3_3D_Card/`):** Removed legacy host traces across static mirrors, `.env.example`, `llms*.txt`, `docs/PRD.md`, `README.md`, `website/assets/businesscard-share.png`, `website/brand-kit/3_3D_Card/shivamwebdesigns-3d-card.html`, and all posters (keeping an edge `308` redirect on `shivamwebdesigns.devs.li` in Vercel so existing printed cards keep working); bumped Service Worker cache (`swd-cache-v4`) with network-first routing for `/assets/businesscard-*`, `/ads.txt`, `robots.txt`, and `sitemap.xml`; added `?v=6` QR/share cache-busters and `must-revalidate` headers in `next.config.ts`; and synchronized all business card HTML mirrors (`shivamwebdesigns.online` / `/businesscard`) with direct `Add to Contacts` (`.vcf`), `Share Card`, and `QR Code`.
  - **IG Feed & Story Poster Spacing Polish (`scripts/generate-instagram-posts.mjs`, `scripts/generate-newdomain-posters.mjs`):** Unified 3:4 Instagram card spacing (`post-1`–`post-3`, `post-6-newdomain-giveaway.png`, `post-7-website-ad-poster.png`, `2160×2880`) and 9:16 Story poster proportions (`story-newdomain-40off.png`, `2160×3840`), removing dead gaps and internal card voids while keeping crisp Instagram Story safe zones.
- **Minimal Cookie Banner, `NEWDOMAIN` 40% Launch Offer, 2x HD Assets & Promo Posters (December 2026):**
  - **`NEWDOMAIN` 40% Launch Giveaway (`app/api/coupons/validate/route.ts`, `components/OffersShowcase.tsx`, `components/GlobalCart.tsx`, `lib/swd-ai.ts`):** Added the `NEWDOMAIN` promo code (40% off existing website redesigns or first custom websites celebrating `https://shivamwebdesigns.online`), one-tap `Claim 40% Off` card with `swd-apply-coupon` cart sync, SEO JSON-LD `Offer`, `llms.txt` coverage, and **ShivamWebDesigns AI** support.
  - **Minimal UI, Spacing, Mobile & Desktop Smoothness (`components/CookieConsent.tsx`, `components/ScrollAnimationProvider.tsx`, `app/globals.css`, `components/PackagesSection.tsx`):** Simplified `CookieConsent` to a compact single-row Graphite notice bar, tuned desktop Lenis wheel inertia (`duration: 0.92`) and mobile scroll reveal easing (`opacity: 0 -> 1`, `12px` lift), replaced catch-all transitions with GPU-composited properties, and removed remaining uppercase label chrome.
  - **2x HD Assets & Promotional Posters (`scripts/generate-newdomain-posters.mjs`, `scripts/generate-instagram-posts.mjs`, `scripts/generate-ai-instagram-post.mjs`, `scripts/generate-social-preview.mjs`):** Enabled `--force-device-scale-factor=2` across asset generators (`2160×2880` HD 3:4 Instagram posts, `2160×3840` 4K UHD Story poster, `2560×1280` HD social preview) and generated a 2-slide domain-shift + 40% off ad carousel (`post-6-newdomain-giveaway.png`, `post-7-website-ad-poster.png`) alongside a 9:16 Instagram Story poster (`story-newdomain-40off.png`).
- **Google AdSense Integration, SEO/AEO/GEO Expansion & `unslop` Asset Redesign (December 2026):**
  - **Google AdSense (`app/layout.tsx`, static HTML mirrors):** Added `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7916799992208650" crossorigin="anonymous"></script>` and `google-adsense-account` (`ca-pub-7916799992208650`) into `<head>` across the Next.js App Router shell and static HTML mirrors.
  - **Full `308` Redirect Coverage & SEO/AEO/GEO (`next.config.ts`, `public/llms.txt`, `public/llms-full.txt`, `app/robots.ts`, `app/layout.tsx`):** Added permanent `308` host redirects (`www.shivamwebdesigns.online`, `*.vercel.app`) and legacy/static path redirects (`/services` → `/packages`, `/review-us` → `/reviews`, `*.html` → canonical routes), added `llms.txt` + `llms-full.txt`, enabled AI crawler rules, and expanded Schema.org `@graph` with `SpeakableSpecification`, `SoftwareApplication` (`ShivamWebDesigns AI`), `HowTo`, and `OfferCatalog`.
  - **Updated Banners & Assets (`public/assets/banner-desktop.png`, `public/assets/banner-mobile.png`, `website/Business_Card_Print_Front_Back.pdf`):** Migrated desktop (`1920×640`) and mobile (`1920×1080`) banners, `website/brand-kit/` copies, and the printable card PDF cleanly to `shivamwebdesigns.online`.
  - **`unslop` Visual Pass & Eyebrow Removal Across Assets & UI (`scripts/generate-instagram-posts.mjs`, `scripts/generate-ai-instagram-post.mjs`, `scripts/generate-social-preview.mjs`, `public/assets/projects/*.svg`, `app/not-found.tsx`, `components/Footer.tsx`, `components/CookieConsent.tsx`):** Audited against [`unslop`](https://github.com/heydamir/unslop) by Damir Sokolovsky ([`@heydamir`](https://x.com/heydamir), CC BY 4.0) — removed uppercase tracked eyebrows (`01 // ...`, `CASE STUDY // ...`, `CORE STUDIO CAPABILITIES`, `HTTP 404 // NOT FOUND`), removed decorative glow blobs/dot grids/emerald shadows, standardized Graphite surfaces (`#0f0f10`, `#141415`, `#19191b`, `#232325`) and `500` typography weights, and aligned Instagram package cards to current pricing (`₹999`, `₹1,999`, `₹2,999`).
- **Official Domain Migration (`shivamwebdesigns.online`), QR Assets, Google Search Console Verification & Services Cleanup (December 2026):**
  - **Canonical Domain Migration (`shivamwebdesigns.online`):** Updated `data/siteConfig.ts`, Next.js metadata/sitemap/robots, API intake notes (`app/api/inquiry/route.ts`), static HTML/XML/TXT mirrors (`public/`, `website/`, root mirrors), project SVG previews (`public/assets/projects/`), social previews (`scripts/generate-social-preview.mjs`), Instagram carousel assets (`scripts/generate-instagram-posts.mjs`, `scripts/generate-ai-instagram-post.mjs`), and engineering documentation (`README.md`, `docs/*`) to `https://shivamwebdesigns.online`.
  - **BigRock DNS & Vercel Primary Domain Configuration (`next.config.ts`, `public/businesscard.html`, `public/assets/businesscard-qr.*`):** Configured BigRock `A` (`216.198.79.1`) and `CNAME www` (`85bc915747fae801.vercel-dns-017.com`) records with `shivamwebdesigns.online` as Vercel Production primary, and regenerated all QR codes (`https://shivamwebdesigns.online/businesscard`), share PNGs, and 3D card back textures for `shivamwebdesigns.online`.
  - **Google Search Console Verification:** Added `google-site-verification=ONplQImUSelTNhTgSSnep0MQPNXUMLPRvObAmuWHL8k` via DNS TXT record on BigRock and Next.js `metadata.verification.google` in `app/layout.tsx`.
  - **Services Removal:** Removed `data/services.ts`, `app/services/page.tsx`, `components/ServicesSection.tsx`, `/services` from `app/sitemap.ts`, and `services` references from **ShivamWebDesigns AI** (`lib/swd-ai.ts`, `components/SwdAiAssistant.tsx`) and AI Instagram slides.
- **ShivamWebDesigns AI Assistant, Living Scratch Card, Route Smoothness & Visual Polish (December 2026):**
  - **ShivamWebDesigns AI (`components/SwdAiAssistant.tsx`, `lib/swd-ai.ts`, `app/api/chat/route.ts`):** Added a monochrome work-only text and voice assistant (with desktop floating launcher and `MobileDock` trigger), strict personal/off-topic guardrails, optional `GEMINI_API_KEY`/`OPENAI_API_KEY` support with built-in studio knowledge fallback, and a **15 requests per 5 hours** IP rate limit (`lib/rate-limit.ts`).
  - **Living Welcome Offer Scratch Card (`components/WelcomeScratchCard.tsx`):** Upgraded to a dual-canvas animated brushed metallic foil with light sweep, pointer spotlight, scratch flake particles, 3D tilt, sparkle reveal burst, and `"Redeem 20% off voucher"` copy.
  - **Page Transitions, Cross-Route Animations & Crisp Monogram (`app/template.tsx`, `ScrollAnimationProvider.tsx`, `Navbar.tsx`, `Footer.tsx`, `ContactReviewHub.tsx`):** Added smooth `animate-page-enter` route transitions, universal `IntersectionObserver` + `MutationObserver` reveal animations across client-side routes and mobile cards, crisp `unoptimized` `498×338` monogram rendering, smooth CSS Grid FAQ accordions (`PackagesSection.tsx`), red required `*` markers on enquiry/review forms, and updated founder LinkedIn URL in `data/founder.ts` and `public/businesscard.html`.
- **Monochrome 3D Chess Redesign, Mood System, Server-Side Coupons & Security Hardening (December 2026):**
  - **Black-and-White 3D Chess Storytelling (`components/chess/ChessScene3D.tsx`, `ChessBackdrop.tsx`, `app/page.tsx`):** Added a lazy-loaded Three.js WebGL chessboard and procedural King, Queen, Rook, Knight, and Pawn pieces with scroll-linked camera choreography across all 7 homepage scenes, tab-hidden pausing, `prefers-reduced-motion` support, and a CSS fallback. Protected `/businesscard` (`public/businesscard.html`) remains completely untouched.
  - **Monochrome Design System (`tailwind.config.ts`, `app/globals.css`, `Navbar.tsx`, `Footer.tsx`, `MobileDock.tsx`):** Unified the site on pure black (`#000000`), deep black (`#080808`), charcoal (`#111111`), dark grey (`#1C1C1C`), and white (`#FFFFFF`) tokens, restored `ShivamWebDesigns | Web Agency` branding, synced desktop/mobile navigation (`Home`, `Projects`, `Packages`, `Founder`, `Contact`, `About Us`, `Your Orders`, `Mood Toggle`), and refined the footer.
  - **Synchronized Mood & Atmosphere System (`MoodProvider.tsx`, `MoodToggle.tsx`, `Ambient3DStage.tsx`):** Added Dark Mode, Weather Mode (Rain, Snow, Sakura), and Space Mode (starfield + occasional meteors) synced across desktop and mobile menus and persisted in `localStorage`.
  - **Pages, Orders & Server-Side Coupon Validation (`app/projects/page.tsx`, `app/founder/page.tsx`, `app/about/page.tsx`, `app/reviews/page.tsx`, `app/orders/page.tsx`, `app/api/coupons/validate/route.ts`):** Separated `/founder` and `/about`, added `/reviews` and `/orders`, and implemented server-side coupon validation (`WELCOME20` 20% + `REVIEW10` 10%, stacking up to 30%).
  - **Security & Legal Compliance (`lib/rate-limit.ts`, `components/LegalHub.tsx`):** Added sliding-window API rate limiting (`429 Retry-After`) across `/api/contact`, `/api/inquiry`, `/api/reviews`, and `/api/coupons/validate`, plus Cookies & Local Storage Policy, Refund & Cancellation Policy, and form consent disclosures.
- **Unified Contact & Reviews, Dedicated Founder Page & Minimal Inquiry Form (`ContactReviewHub.tsx`, `app/founder/page.tsx`, `app/start-project/page.tsx`, `Navbar.tsx`, `Footer.tsx`):**
  - Separated dedicated `/contact` (Direct Contact & Enquiry) and `/reviews` (Write a Review + All Published Reviews) hubs (`components/ContactReviewHub.tsx`).
  - Replaced the long multi-step Project Brief form on `/start-project` (`Project type *`, INR budget tiers, timeline buttons, reference URL, notes) with the minimal `"Send a message"` / `"General Contact & Inquiries"` form (`Your name *`, `Email address *`, `Subject`, `Message *`, **`Send enquiry`**).
  - Restored a dedicated minimal **Founder** page (`/founder`) in the top header (`Home`, `Packages`, `About`, `Founder`, `Contact`), removed the redundant `"Web Agency"` uppercase sub-label in `Navbar.tsx`, and synced Footer & `sitemap.xml` links.
- **Ultra-Minimal Titles & Descriptions, Scratch Working Process, Moving Reviews & Unified About+Founder:**
  - **Header & Intake Streamlining (`Navbar.tsx`, `Footer.tsx`, `app/start-project/page.tsx`):** Removed `Start a project` CTA buttons from the desktop/mobile header (`Navbar.tsx`) leaving the clean nav + `Orders` trigger, removed `"Initiate a Project Brief"` from `/start-project`, and centered/fixed `Footer.tsx` spacing (`pb-28 md:pb-12`) with clean bottom legal & review links (`Privacy`, `Terms`, `Legal`, `Review Us?`).
  - **Streamlined Homepage Cadence (`app/page.tsx`):** Removed `Showcase & Reputation` (`SpatialStack`), `Services` / `Capabilities` (`ServicesSection`), `Client Case Studies & Reputation` (`FeaturedProjects`), and standalone `FounderPreview`, keeping purely minimal titles, genuine descriptions, clear `*9` pricing packages, interactive working process, live moving client reviews, and direct inquiry CTAs.
  - **Minimal Working Process Scratch Card & Fullscreen Celebration (`WorkingProcess.tsx` &amp; `app/page.tsx`):** Removed `Why brands choose SWD` from the homepage, removed the `Reveal steps` button and extra helper lines from the scratch foil (`Scratch to reveal`), lowered the trigger threshold (`~8–10%` light scratch reveals the steps instantaneously), and added a full-screen dual-cannon animated confetti party bomber celebration across the viewport upon unlock.
  - **Moving Left-to-Right Reviews with Card Lift (`components/LiveReviewsSection.tsx`):** Added smooth `requestAnimationFrame` horizontal glide across verified review cards with vertical lift hover states (`hover:-translate-y-1.5`), pause on hover/touch, and seamless loop right on the homepage ahead of direct contacts (`InquiryCTA`).
  - **Unified About & Founder Experience (`app/about/page.tsx` &amp; `app/founder/page.tsx`):** Consolidated Studio Story, Mission/Vision, Core Principles, and Founder Shivam Purohit onto one tight, mobile-friendly view on `/about` (with `/founder` redirecting cleanly to `/about#founder`).
  - **Minimal Navigation, Minimal Footer & Enhanced SEO (`data/siteConfig.ts`, `Footer.tsx`, `MobileDock.tsx`, `app/layout.tsx`, `public/sitemap.xml`):** Removed Services from navigation and footer, compacted footer to two clean rows, re-enabled accessible viewport pinch-to-zoom, and expanded Schema.org JSON-LD `@graph` with `FAQPage` rich results and updated sitemap entries.
- **Proprietary Symbols, Centered Review UI, `*9` Pricing & Mobile Accessibility:**
  - Created custom vector symbol suite (`components/ui/StudioSymbols.tsx`) and rebuilt `StarRadioRating` with centered animated SVG stars and keyboard focus states.
  - Removed noisy `CLIENT ENDORSEMENTS // LIVE SYNC`, `LIVE FEED`, `PACKAGES // FIXED PRICES`, and `//` eyebrow slashes across UI components, `/packages`, `/about`, `/founder`, `/services`, `/projects`, and legacy static HTML.
  - Aligned all package and add-on pricing to the `*9` pattern (`₹999`, `₹1,999`, `₹2,999`, `₹199`, `₹299`, `₹399`, `₹599`) across `data/packages.ts`, JSON-LD schemas, and review selectors.
  - Centered review stars, rating summary pill, and `"Write a review"` CTA controls for balanced mobile and desktop responsiveness (`min-h-[44px]` touch buttons, `16px` iOS-safe form inputs, and accessible `Footer` Review Us badge).
- **Homepage Showcase & UI Unslop (`Hero.tsx`, `SpatialStack.tsx`, `FeaturedProjects.tsx`, `ServicesSection.tsx`, `PackagesSection.tsx`, `LiveReviewsSection.tsx`, `globals.css`):** Removed the floating `WEB ARCHITECTURE & SPATIAL UI` badge, eliminated decorative blur glows and orbital conic spinners, standardized graphite surfaces (`#0f0f10`–`#232325`) and `cubic-bezier(0.22, 1, 0.36, 1)` motion timing, and replaced "Four Layers of Engineering Precision" with an interactive 3-mode Client Showcase & Reputation studio (`Brand Flagship`, `3D Digital Card`, `Conversion Funnel`).

### Fixed
- **"Your Orders" drawer (`components/GlobalCart.tsx`):** The page behind the drawer no longer scrolls while it is open (it stays visible), and the drawer body (package, add-ons, "Your Details" form) scrolls on its own so all fields can be filled in. The scroll lock now applies to both `<html>` and `<body>` (iOS Safari safe) and restores the previous scroll position on close. Wheel and touch events inside the drawer are no longer captured by page-level smooth-scroll handlers.
- **Order status modal (`components/OrderStatusModal.tsx`):** Uses the same background scroll lock, with an independently scrolling card.

---

## 10. License & Intellectual Property

- **Source Code:** Distributed under the [MIT License](LICENSE).
- **Brand Assets & Media:** All logos, trademarks, studio photography, and proprietary brand graphics are protected under [ASSET_RIGHTS.md](ASSET_RIGHTS.md) and may not be reproduced without written consent.

---

© 2026 **ShivamWebDesigns**. All rights reserved.
