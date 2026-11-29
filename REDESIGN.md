MASTER PROMPT — SHIVAMWEBDESIGNS COMPLETE WEBSITE REDESIGN
Use this git clone https://github.com/heydamir/unslop
mkdir -p ~/.gemini/config/skills && cp -r unslop/skills/unslop ~/.gemini/config/skills/
Act as a senior creative director, award-winning UI/UX designer, senior frontend engineer, 3D web experience developer, accessibility specialist, and performance engineer.
Your task is to redesign and improve the existing ShivamWebDesigns website into a premium, immersive, black-and-white, 3D chess-inspired digital agency experience.
This is a complete website redesign, not a simple landing-page makeover.
The final result must be visually exceptional, technically reliable, fully responsive, accessible, smooth, and genuinely functional on desktop, mobile, and tablet.

1. CRITICAL RULES — READ FIRST
1. Inspect the existing project, source code, routes, components, dependencies, APIs, database, and current functionality before making changes.
2. Preserve existing working features and business logic wherever possible.
3. Do not fabricate projects, clients, testimonials, reviews, achievements, statistics, or business claims.
4. Do not replace working systems with decorative mockups.
5. Do not leave buttons, links, forms, menus, filters, animations, or controls non-functional.
6. Do not introduce unnecessary dependencies or duplicate systems.
7. Do not remove existing useful content or functionality without a clear reason.
8. Do not expose API keys, environment variables, private customer information, or admin credentials.
9. Do not sacrifice accessibility or performance for visual effects.
10. Test the actual implementation, not just the appearance.
ABSOLUTE EXCEPTION: BUSINESS CARD
The existing /businesscard page is already finished.
DO NOT TOUCH IT.
* Do not redesign it.
* Do not modify its layout, styling, animations, components, or functionality.
* Do not refactor its source files.
* Do not change its front/back interaction, QR code, sharing, contact details, or 3D presentation.
* Do not apply the new chess theme to the business card.
* Do not break its existing route or links.
Treat the business card as a protected, independent, completed product.
If a shared component change could affect it, verify compatibility before making that change. Prefer isolating the redesign from the business card.

2. CREATIVE DIRECTION
Theme: THE STRATEGIC DIGITAL EXPERIENCE
The website should communicate strategy, precision, intelligence, craftsmanship, and premium digital design.
Use chess as a visual storytelling language—not as a repetitive decorative pattern.
The central visual concept:
Every move has a purpose. Every detail has a strategy. Every website has a goal.
The experience should feel like a premium digital studio with a cinematic 3D chess world.
Color system
Primary palette:
* Pure black: #000000
* Deep black: #080808
* Charcoal: #111111
* Dark grey: #1C1C1C
* Medium grey: #777777
* Light grey: #D0D0D0
* White: #FFFFFF
* Soft white: #F5F5F5
Use black and white as the dominant colors.
Use gradients, reflections, shadows, and metallic surfaces sparingly.
Avoid:
* Unnecessary bright colors.
* Rainbow gradients.
* Generic purple/blue SaaS styling.
* Excessive glassmorphism.
* Cartoon chess graphics.
* Repetitive chess icons.
* Cheap-looking 3D assets.
Materials and lighting
Use realistic and carefully controlled materials:
* Polished black marble.
* Matte black surfaces.
* Frosted white surfaces.
* Brushed metallic accents.
* Reflective chess pieces.
* Soft studio lighting.
* Dramatic but readable shadows.
* Subtle ambient reflections.
The result must feel sophisticated, not visually noisy.
Typography
Use a premium typography system.
Suggested direction:
* Modern sans-serif for navigation, paragraphs, buttons, and interface elements.
* Elegant display typography for major headlines.
* Strong contrast between headline, body, captions, and labels.
* Large, confident typography without excessive text.
* Consistent line heights and letter spacing.
Use existing fonts if they are already appropriate. Do not add multiple font families unnecessarily.

3. 3D CHESS EXPERIENCE
Create a cohesive 3D chess environment that responds to scrolling and user interaction.
The chessboard and pieces should feel like real objects in a designed digital environment.
Main 3D concept
Create:
* A realistic 3D chessboard.
* High-quality black and white chess pieces.
* A king as the primary visual symbol.
* A knight representing movement and creativity.
* A rook representing structure and reliability.
* A queen representing strategic thinking.
* Controlled camera movements.
* Scroll-linked scene transitions.
* Smooth object movement.
* Cinematic lighting and shadows.
Scroll-driven storytelling
The 3D environment should evolve as the user scrolls through the website.
Scene 1 — Opening Move / Hero
* A cinematic chessboard appears in a dark environment.
* A polished king stands as the central object.
* Camera slowly moves toward the board.
* The king rises or moves slightly when the hero becomes visible.
* Main headline appears through a refined text reveal.
* Primary CTA buttons appear with a smooth entrance.
Headline direction:
"MAKE YOUR NEXT DIGITAL MOVE."
Supporting text:
"We design and develop thoughtful digital experiences that help businesses move forward."
CTA:
* Start a Project
* Explore Our Work
Scene 2 — Our Strategy
* The camera transitions to another part of the board.
* A knight moves through a controlled animation.
* The movement represents the agency's working process.
Three stages:
1. Discover
2. Design
3. Develop
Each stage should have meaningful descriptions and an appropriate visual interaction.
Scene 3 — Projects
* A rook transforms into or reveals architectural portfolio frames.
* Display actual projects only if they exist.
* If no projects are available, show an intentional premium "Projects Coming Soon" experience.
* Never create fake portfolio entries.
Scene 4 — Our Philosophy
* A queen moves across the board.
* The movement reveals the agency's philosophy.
Use this exact statement:
"No templates. No page builders. No bloat. Just hand-built, lightning-fast websites that turn visitors into clients worth keeping."
Make the statement visually powerful and readable.
Scene 5 — Packages
* Chess pieces arrange into a deliberate formation.
* Pricing cards enter with subtle animation.
* Display actual packages, prices, services, and offers from the existing project data.
* Keep package details readable and easy to compare.
* All package actions must work.
Scene 6 — Founder and About
* A king-inspired visual transition introduces the founder.
* Present the founder's actual profile and information.
* Explain the agency's origin, mission, vision, and design philosophy.
* Link to the full Founder and About Us pages.
Scene 7 — Final Move
* Camera gradually pulls away from the chessboard.
* Pieces settle into a final composition.
* Reveal:
"YOUR NEXT MOVE STARTS HERE."
Description:
"Whether launching a new flagship or upgrading an existing website, reach out directly to start your build."
Buttons:
* Start a Project
* Chat on WhatsApp
WhatsApp: https://wa.me/917861965480?s=p
Important 3D implementation rules
* Use the existing project architecture and dependencies where possible.
* Consider React Three Fiber and Three.js for 3D scenes if compatible with the current stack.
* Consider GSAP ScrollTrigger for coordinated scroll animations.
* Use Motion or the existing animation library for UI transitions.
* Avoid loading several expensive WebGL scenes simultaneously.
* Prefer a shared 3D scene/controller where appropriate.
* Lazy-load scenes.
* Pause or reduce animation when scenes are off-screen.
* Optimize 3D models, textures, lighting, and shadows.
* Avoid unnecessarily complex geometry.
* Provide a visually consistent CSS fallback if WebGL is unavailable.
* Respect reduced-motion preferences.
* Never make essential text or navigation dependent on WebGL.
* Do not make scrolling feel trapped or delayed.
* Do not use scroll hijacking.
* The website must remain usable if 3D rendering fails.

4. COMPLETE WEBSITE ARCHITECTURE
Inspect existing routes first. Preserve existing working routes and adapt this architecture to the actual project.
Home /
Create the complete cinematic experience.
Sections:
1. Hero and opening chess scene.
2. Agency introduction.
3. Working process.
4. Projects preview.
5. Agency philosophy.
6. Packages preview.
7. Founder preview.
8. About Us preview.
9. Latest six reviews.
10. Final CTA.
11. Footer.
Every section should have a clear purpose and a consistent visual language.
Projects /projects
* Premium portfolio layout.
* Actual projects only.
* Project cards should have real destinations and information.
* If there are no projects, create a tasteful Coming Soon page.
* Do not use invented case studies.
Packages /packages
* Display real services and pricing.
* Clear package comparisons.
* Explain deliverables and scope.
* Working purchase/start-project actions.
* Responsive pricing cards.
* Clear terms and conditions.
Founder /founder
* Actual founder profile.
* Professional biography.
* Role and background.
* Relevant skills and expertise.
* Real contact and social links.
* Strong editorial layout.
About Us /about
Explain:
* Agency journey.
* Why ShivamWebDesigns was created.
* Mission.
* Vision.
* Design philosophy.
* Working principles.
* Why clients should consider the agency.
The About page must be distinct from the full Founder profile.
Contact /contact
* Professional contact page.
* Working inquiry form.
* Email and WhatsApp contact.
* LinkedIn, GitHub, and Instagram links.
* Clear response expectations only if established.
Start Project /start-project
Use the same underlying inquiry system as Contact.
Do not create duplicate inquiry databases or separate disconnected forms.
Reviews /reviews
* Display genuine published reviews.
* Keep customer permissions and privacy in mind.
* Include a review submission flow.
* Show achievements only when verified.
* Do not invent client identities or reviews.
* Clearly explain any review incentive.
* Never condition an incentive on positive feedback.
Homepage should display the latest six genuine reviews and link to View All Reviews.
Orders /orders
* Show real persisted customer orders.
* Provide secure access to customer order information.
* Display meaningful order statuses.
* Never show fake sample orders as real customer data.
Admin /admin
* Private, authenticated admin dashboard.
* Manage inquiries, orders, reviews, coupons, and website content where supported.
* Enforce server-side authorization.
* Protect sensitive information.
* Do not create a fake dashboard that only looks functional.
Legal /license
* Maintain legal documentation.
* Use readable typography and accessible layouts.
* Preserve existing legal information unless an update is required.
Business card /businesscard
PROTECTED. DO NOT MODIFY.

5. GLOBAL NAVIGATION AND HEADER
Create a premium, consistent header across the redesigned website.
Brand:
* Existing ShivamWebDesigns logo.
* Text: ShivamWebDesigns | Web Agency.
* Clicking the brand returns to Home.
Navigation destinations:
* Home
* Projects
* Packages
* Founder
* Contact
* About Us
* Your Orders
* Mood Toggle
Use a refined desktop navigation with appropriate spacing.
The mobile menu must contain the same destinations and features.
Do not hide important functionality on mobile.
Header behavior
* Transparent or visually integrated with the hero initially.
* Transition to a readable background when scrolling if needed.
* Smooth active-link indication.
* Keyboard accessible.
* Proper focus states.
* No layout shifts.
* No overlapping with page content.
* Menu opens and closes reliably.
* Escape closes the menu.
* Selecting a destination closes the mobile menu.
* Prevent accidental background scrolling while the mobile menu is open.

6. MOOD AND ATMOSPHERE SYSTEM
Preserve and improve the existing Mood Toggle functionality.
Provide three modes:
1. Dark Mode
2. Weather Mode
3. Space Mode
Dark Mode
* Default premium monochrome experience.
* Minimal environmental effects.
Weather Mode
* Optional rain.
* Snow.
* Sakura petals.
* Subtle atmospheric effects.
Space Mode
* Stars.
* Occasional falling stars.
* Subtle cosmic movement.
* Restrained depth effects.
Requirements
* Mood selection must work on desktop and mobile.
* Mobile menu must include Mood Toggle.
* Mood selection must stay synchronized between devices and components within the current session.
* Persist selection appropriately using the existing implementation or a safe client-side preference.
* No page reload required.
* No sound.
* Respect reduced-motion preferences.
* Do not reduce readability.
* Effects must not block buttons or interactions.
* Avoid unnecessary CPU and GPU use.
* Ensure all modes work on small phones.
The chess theme remains the main design identity. Mood modes should complement it, not replace the entire visual system.

7. RESPONSIVE DESIGN — ALL DEVICES
This is a major requirement.
Desktop and mobile must feel like the SAME website, with the same identity, information architecture, visual language, and features.
Do not build a desktop website and a separate, unrelated mobile website.
Adapt layouts intelligently to available screen space.
Test at these representative viewport sizes:
Device category	Viewport
Small phone	320 × 568
Standard phone	375 × 667
Large phone	390 × 844
Modern large phone	430 × 932
Small tablet	768 × 1024
Large tablet	1024 × 1366
Laptop	1280 × 800
Desktop	1440 × 900
Large desktop	1920 × 1080
Also test intermediate widths and both portrait and landscape where relevant.
Mobile layout
* Compact but premium header.
* Readable hero typography.
* Same chess narrative with optimized 3D scenes.
* Reduced model and particle complexity.
* Touch-friendly controls.
* No hover-only interactions.
* No horizontal overflow.
* No clipped text.
* No overlapping elements.
* Proper spacing between sections.
* Comfortable reading width.
* Buttons easy to tap.
* Pricing cards stack cleanly.
* Forms remain usable.
* Footer columns become a logical mobile layout.
Tablet layout
* Use balanced two-column or single-column layouts as appropriate.
* Preserve visual hierarchy.
* Avoid stretched cards.
* Ensure 3D elements do not cover text.
* Maintain comfortable touch targets.
Desktop layout
* Make good use of screen width.
* Use balanced whitespace.
* Keep readable text widths.
* Use larger cinematic 3D scenes where performance allows.
* Avoid unnecessarily wide paragraphs.
* Keep the navigation and content aligned.
Responsive implementation
Use fluid sizing with sensible constraints.
Consider:
* CSS Grid.
* Flexbox.
* clamp() typography.
* Responsive spacing variables.
* Aspect-ratio control.
* Container queries when useful.
* Responsive image sizes.
Do not simply shrink the desktop design to fit a phone.

8. DESIGN SYSTEM AND UI COMPONENTS
Create a consistent reusable design system.
Include:
* Color tokens.
* Typography scale.
* Spacing scale.
* Border radius rules.
* Shadows.
* Surface styles.
* Button variants.
* Input styles.
* Card styles.
* Navigation states.
* Focus states.
* Animation timing.
* Responsive breakpoints.
Buttons
Primary:
* Strong contrast.
* Clear label.
* Smooth hover and press feedback.
* Accessible focus state.
Secondary:
* Subtle outline or surface treatment.
All buttons must have real actions.
Cards
* Consistent geometry.
* Restrained borders.
* Subtle elevation.
* Clean information hierarchy.
* Optional hover depth.
* Touch-friendly behavior.
Forms
* Clearly labeled fields.
* Helpful validation.
* Inline error messages.
* Loading states.
* Success confirmation.
* Keyboard support.
* Server-side validation for important data.
* No fake success messages.
Loading and empty states
Create intentional, designed states for:
* Loading.
* Empty projects.
* No reviews.
* No orders.
* No search results.
* Failed form submission.
* Network errors.
* Unavailable 3D rendering.

9. ANIMATION AND INTERACTION SYSTEM
Create a consistent animation language.
Motion principles
* Smooth.
* Precise.
* Purposeful.
* Natural.
* Premium.
* Never distracting.
Required animations
* Page entrance transitions.
* Scroll reveal.
* Headline text reveal.
* Staggered content reveal.
* 3D chess piece movement.
* Camera movement.
* Scroll-linked scene transitions.
* Button hover and press feedback.
* Navigation transitions.
* Card hover depth.
* Form feedback.
* Mobile menu transitions.
* Mood transitions.
* Loading transitions.
Timing guidance
Use animation timing according to complexity:
* Micro-interactions: approximately 120–220 ms.
* UI transitions: approximately 180–350 ms.
* Section reveals: approximately 400–800 ms.
* Cinematic 3D movements: approximately 700–1400 ms.
These are starting guidelines, not rigid values.
Accessibility
* Respect prefers-reduced-motion.
* Disable or simplify unnecessary movement.
* Never require animation to understand content.
* Avoid flashing and aggressive parallax.
* Keep text readable during transitions.
* Do not animate every element.
* Do not make scrolling feel slow.
Mobile motion
* Use lighter animations.
* Avoid excessive parallax.
* Avoid large expensive particle systems.
* Optimize 3D rendering for touch devices.
* Do not depend on hover.
* Preserve the same overall storytelling.

10. FUNCTIONALITY — EVERYTHING MUST WORK
Audit every existing feature before redesigning.
Preserve and test:
* Navigation.
* Mobile navigation.
* Mood toggle.
* Project links.
* Package selection.
* Cart/order system.
* Coupon validation.
* Inquiry form.
* Start Project form.
* Reviews.
* Review submission.
* WhatsApp links.
* Email links.
* LinkedIn links.
* GitHub links.
* Instagram links.
* Order history.
* Admin access.
* Legal documentation.
* SEO.
* QR/contact integrations where used elsewhere.
Coupon system
Preserve existing coupon behavior and validate it securely.
Existing coupon concepts:
* WELCOME20 — 20% discount.
* REVIEW10 — 10% review-submission incentive.
If stacking is already supported, preserve the agreed additive calculation: 20% + 10% = 30%.
Show:
* Original price.
* Each discount.
* Total discount.
* Final price.
Validate coupons on the server. Prevent invalid, expired, repeated, tampered, or negative-price orders.
Do not invent coupon eligibility, redemption limits, or expiry dates. Inspect the actual implementation and existing business rules.
Inquiry system
Contact and Start Project must use one underlying inquiry system.
Do not duplicate data storage.
Reviews
Do not create fake testimonials or ratings.
Review incentives must never require a positive rating.
Admin and customer data
Enforce access control on the server. Never rely only on hiding a UI element.

11. FOOTER DESIGN
Create a refined monochrome footer.
Brand:
* ShivamWebDesigns logo.
* ShivamWebDesigns | Web Agency.
Discover:
* Home
* Projects
* Packages
* Founder
* Contact
* About Us
Connect:
* Direct Email
* LinkedIn
* GitHub
* Instagram
* 3D Business Card
* WhatsApp
Additional:
* Review Us
* Legal Documentation
* Start a Project
Copyright:
© 2026 ShivamWebDesigns. All rights reserved.
Use the existing real URLs and destinations.
The Review Us link should be simple and clean, not enclosed in an unnecessary decorative box.
The 3D Business Card link must continue to point to the protected existing page.

12. SEO, ACCESSIBILITY, SECURITY, AND PERFORMANCE
SEO
* Unique page titles.
* Meta descriptions.
* Canonical URLs.
* Open Graph metadata.
* Appropriate social sharing metadata.
* Sitemap.
* Robots configuration.
* Semantic HTML.
* Structured data only where accurate.
* Descriptive image alt text.
* Proper heading hierarchy.
* Internal linking.
* No fake SEO claims.
Accessibility
Aim for WCAG 2.2 AA.
* Semantic landmarks.
* Keyboard navigation.
* Visible focus indicators.
* Accessible forms.
* Appropriate labels.
* Good contrast.
* Accessible menus.
* Screen-reader-friendly content.
* Reduced-motion support.
* No information conveyed by color alone.
* Touch targets approximately 44 × 44 CSS pixels where practical.
Performance
* Optimize images.
* Lazy-load below-the-fold assets.
* Split expensive code.
* Lazy-load 3D scenes.
* Optimize fonts.
* Avoid unnecessary re-renders.
* Minimize layout shifts.
* Pause off-screen animations.
* Reduce GPU usage on mobile.
* Keep essential content server-rendered or available without 3D.
* Avoid loading multiple heavy scenes simultaneously.
Target strong Core Web Vitals and a fast first meaningful experience.
Do not sacrifice functionality to achieve a performance score.
Security
* Validate important inputs on the server.
* Protect admin routes and APIs.
* Protect customer order information.
* Avoid exposing secrets.
* Sanitize user-submitted content appropriately.
* Use secure authentication and authorization.
* Preserve existing security protections.

13. TECHNICAL IMPLEMENTATION
First inspect the actual framework, dependency versions, and existing architecture.
Use the current stack unless there is a compelling technical reason to change it.
Potential tools, only if compatible and necessary:
* Next.js.
* React.
* Tailwind CSS.
* Three.js.
* React Three Fiber.
* GSAP ScrollTrigger.
* Motion.
* Lucide icons.
Do not install all of these automatically.
Use reusable, maintainable components.
Keep the following concerns separated:
* Layout.
* Navigation.
* 3D scenes.
* Scroll controller.
* Animation utilities.
* Mood system.
* Forms.
* Orders.
* Reviews.
* Packages.
* Admin.
* Shared design tokens.
Avoid giant components and duplicated code.
Do not rewrite the business card.
Do not break existing database schemas, API contracts, or deployed routes.

14. IMPLEMENTATION PROCESS
Work in controlled stages.
Stage 1 — Audit
* Inspect the repository.
* Understand all routes and current functionality.
* Identify existing reusable components.
* Identify the protected business card files and dependencies.
* Record current dependencies.
* Identify performance and accessibility issues.
* Do not start destructive changes before understanding the project.
Stage 2 — Design system
* Establish typography, colors, spacing, surfaces, breakpoints, and motion rules.
* Build shared layout and navigation.
* Verify desktop and mobile foundations.
Stage 3 — 3D environment
* Build optimized chessboard and chess pieces.
* Create camera and scroll controllers.
* Implement the hero scene.
* Add the remaining scenes incrementally.
* Test mobile fallback and performance.
Stage 4 — Page redesign
* Redesign Home.
* Redesign Projects.
* Redesign Packages.
* Redesign Founder.
* Redesign About.
* Redesign Contact and Start Project.
* Redesign Reviews.
* Improve Orders and Admin interfaces.
* Preserve Legal and Business Card functionality.
Stage 5 — Functionality
* Verify all forms.
* Verify all buttons and links.
* Verify order and coupon logic.
* Verify review submission.
* Verify access control.
* Verify mood switching.
* Verify mobile navigation.
Stage 6 — Responsive and accessibility testing
* Test all specified viewports.
* Test keyboard navigation.
* Test reduced-motion mode.
* Test touch interactions.
* Test WebGL fallback.
* Check overflow and layout shifts.
Stage 7 — Final quality assurance
* Run lint.
* Run type checks if configured.
* Run production build.
* Fix errors and warnings caused by the changes.
* Test every route.
* Test all critical interactions.
* Verify that the business card remains unchanged and fully functional.
* Review performance and accessibility.

15. FINAL ACCEPTANCE CRITERIA
The redesign is complete only when:
1. The website has a consistent premium black-and-white chess identity.
2. 3D chess scenes respond smoothly to scrolling.
3. Desktop and mobile feel like the same complete experience.
4. All specified screen sizes are usable.
5. All important functionality works.
6. All existing real data and business rules are preserved.
7. No fake content has been introduced.
8. Navigation and mood toggle work on mobile and desktop.
9. Forms provide real validation and reliable feedback.
10. 3D effects do not block content or interaction.
11. Accessibility and reduced-motion support are implemented.
12. SEO and performance are improved.
13. Production build succeeds.
14. The protected /businesscard page has not been modified or broken.
FINAL INSTRUCTION
Do not simply make the website look different.
Create a cohesive, premium, immersive digital agency experience with a clear visual identity, purposeful chess-inspired 3D storytelling, excellent responsive layouts, accessible interactions, and reliable functionality.
Prioritize this order:
Functionality → Accessibility → Performance → Visual quality → Decorative effects.
Make thoughtful design decisions independently, but inspect existing code and business logic before changing them.
Do not stop after creating the homepage. Complete the entire requested website redesign and test it.
Do not claim a feature is complete unless it has actually been implemented and tested.
