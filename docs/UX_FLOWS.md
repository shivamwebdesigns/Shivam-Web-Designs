# User Experience Flows

Flows describe current product intent. Confirm labels, available controls, and backend outcomes in the implementation before changing behavior.

## Explore the studio

1. A visitor opens the home page and navigates the work, packages, founder information, and reviews.
2. The visitor opens a project detail page or the standalone business card to inspect the studio's work.
3. Internal search helps find site content; `/search` is not intended as a search-engine landing page.

## Select a package

1. The visitor compares current packages and add-ons on `/packages`.
2. The visitor chooses a package or add-ons; the order summary reflects the selection in browser state.
3. The visitor may apply an eligible offer and proceeds to `/orders` or the inquiry flow.
4. Browser-stored order details are not proof of server persistence or payment.

## Submit a project inquiry or message

1. The visitor opens `/start-project` or `/contact` and enters the required details.
2. The browser validates for usability; the API repeats validation on the server.
3. The API saves the inquiry to Firestore before reporting success. An optional Resend email is reported separately.
4. If persistence fails, the user receives an error and should retry or use the direct contact options provided by the site.

## Submit a review

1. The visitor submits a name, email, rating, and review through `/reviews`.
2. The public review response omits the email, and the flow may return review-discount information.
3. Review storage includes an in-memory fallback; do not promise persistence if Firestore is unavailable.

## Manage inquiries

1. The owner opens `/admin` and authenticates with the configured Google account through Firebase.
2. The browser sends the ID token to an admin API.
3. The server verifies token validity, verified email, configured owner email, and Google sign-in provider before returning data.
4. The owner can page through inquiries and mark them done. Authorization is enforced by the server, not the unlinked route.

## Use the standalone business card

The visitor opens `/businesscard`, interacts with the separate card experience, and can follow its available contact/social links or download its generated vCard. Confirm the card's current contact fields in its source before describing exported details.
