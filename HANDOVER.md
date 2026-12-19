# Handover and honest status

## What works (tested in headless Chrome, 320 to 2560 px wide)
- Four scenes, wheel/touch/keyboard navigation, Arabic RTL default and EN toggle, reduced-motion mode.
- Order drawer writes to Firestore collection `orders`. A real test order was placed from the live preview and the success message showed.
- Falls back to a 2D bottle render if WebGL or the .glb fails.

## Data model
`orders`: name, phone, governorate, address, qty, unitPrice (140), total, notes ("Cash on delivery"), status ("new"), lang, createdAt (server timestamp), and `uid` when the customer was signed in.

`users/{uid}` (created on a signed-in customer's first order): name, phone, governorate, address, email, updatedAt (server timestamp). Nothing else is stored about customers. Firebase Authentication also keeps the customer's email address and sign-in metadata.

## Security rules audit (checked against the live project)
Verified by REST calls with only the public API key:
- Listing/reading `orders` anonymously: denied.
- Creating an order with an extra field, status other than "new", or qty 999: denied.
- Reading any other collection: denied. `products` is public-read, admin-write.
- Firebase Auth email/password sign-up: enabled (customers create accounts). Only email + password; no social login, no phone sign-in.
- Reads, updates and deletes of orders: only the admin UID, or the owner of the order (`uid == request.auth.uid`) for reading their own history.
- `users/{uid}`: readable and writable only by that signed-in user.
- Order documents are validated: `unitPrice == 140`, `total == unitPrice * qty`, `createdAt == request.time`, `status == "new"`, and `uid` (when present) must equal the caller's uid.

## Not production-ready (real gaps)
1. No spam or rate protection. Anyone with the public API key can create valid-looking orders in bulk. Fix: Firebase App Check (reCAPTCHA Enterprise) with enforcement, or a Cloud Function (Blaze plan) with per-IP limits and a honeypot.
2. `unitPrice`, `total`, `createdAt` and `notes` are not validated by the rules, so a client can send a wrong price. Admin must treat qty and phone as the truth and recompute totals. Fix: add rules `d.unitPrice == 140 && d.total == d.unitPrice * d.qty && d.createdAt == request.time`.
3. Phone format is only length-checked. No Egyptian-number regex server side, no duplicate-order detection.
4. No customer notification (no email, WhatsApp or SMS on new order). Admin must open the admin site to see orders.
5. The 3D bottle comes from an AI-generated mesh (TRELLIS) with the real label photos projected on. Its silhouette is approximate and slightly lumpy at the base and cap. A proper CAD or photogrammetry model would be better for a premium sale.
6. Product images are the owner's two label photos and generated island plates. No product photography set, no real lifestyle photos.
7. Analytics is wired (GA4 `G-XY9WZ9NE8Z`, consent mode v2, denied until the visitor accepts). Still missing before launch: a written privacy policy and terms page, a data-retention answer, and a cookie/consent statement covering Firestore data (the banner only covers analytics). Since the site stores names, phones and addresses, these are required.
8. No automated test suite in the repo. Checks were run with ad hoc Playwright scripts.
9. Wording is limited to the label claim "Contributes to normal formation of red blood cells and haemoglobin". Any additional health wording needs a regulatory review (Egypt NFSA, label reg. no. as printed on the pack).
10. Hosting: the preview is on a free Surge subdomain. A custom domain, HTTPS with HSTS and real hosting plan are needed for launch. Remove the `noindex` tag only on the owner's go-ahead.
11. Firebase is on the free Spark plan under a personal Google account. Quotas and ownership must be transferred to the buyer.
12. No password reset or email verification flow for customers yet: a customer who forgets the password has no self-service route. Firebase's built-in reset email can be added (one screen).
13. Account deletion removes the account and saved profile, but order records stay (name, phone, address) for accounting. Erasing those is a manual admin step in the Firebase console. The live Firestore rules do not let a customer delete their own orders, so the client cannot do it. If full self-service erasure is wanted, add the rule `allow delete: if request.auth != null && resource.data.uid == request.auth.uid` for finished orders and re-publish.
14. Customer order history is limited to the newest 20 documents fetched, of which 5 are shown. Fine at launch volume, needs pagination later.
15. The GA4 data stream URL is still the Surge preview address. At launch, change it in Admin > Data streams > Mepapple store web > Stream URL; the measurement ID stays the same.

## Customer accounts (built and tested end to end)
- Email + password sign-up and sign-in with Firebase Auth. The panel sits at the top of the order drawer (`#acct`), collapsed behind "Have an account?".
- On the first signed-in order the customer's name, phone, governorate and address are saved to `users/{uid}`. Next visit the form is pre-filled, and a "One-click order" button appears in the drawer.
- "Your orders" lists the customer's own orders with date, quantity, total and status.
- Verified with Playwright against the deployed preview on 5 Dec 2026 at 390x844 and 1280x800: guest order, register, log out, log back in, signed-in order, one-click order, history showing both orders, no console errors.
- "Forgot password?" sends the Firebase reset email to the address typed in the form.
- "Delete account" asks for confirmation, then deletes the `users/{uid}` document and the Firebase Auth user. Order records are kept for accounting, as the privacy policy states. If Firebase refuses because the sign-in is not recent, the customer is told to log out and back in first.
- Legal pages: `privacy.html` and `terms.html`, Arabic by default with `?lang=en`. Both are drafts: they carry a visible draft banner and highlighted placeholders (`[DELIVERY-TIME]`, `[DELIVERY-FEE]`, `[RETURNS-POLICY]`, `[CONTACT-EMAIL]`) that the owner must fill. `launch.sh` removes the banners; the placeholders must be replaced by hand.
- Test accounts were created in the live project (`qa.instinct.mepapple+...@example.com`) with orders labelled "طلب اختبار - تجاهل". Delete them in Firebase Console > Authentication and Firestore before launch.

## Analytics (GA4)
- Property "Mepapple store" under the account "Mepapple", created with moaazconsultant@gmail.com. Egypt, Africa/Cairo, EGP, small business, shopping.
- Web stream "Mepapple store web": stream ID 16481824940, measurement ID **G-XY9WZ9NE8Z**.
- `analytics.js` loads gtag only when `GA_ID` is set, with Consent Mode v2: ad_storage, ad_user_data, ad_personalization and analytics_storage are denied by default. A small bilingual banner asks once; accepting grants analytics_storage and stores the answer in `localStorage.mp_consent`.
- Events: page_view (automatic), `begin_checkout` on drawer open, `purchase` on order success, `sign_up`, `login`.
- The property was created in the same Google account as the Firebase project, so GA data is separate from Firestore. No Ads account is linked and no ad data is collected.

## SEO / GEO
- Arabic title and description, English title on toggle, canonical, hreflang, OG/Twitter cards, `sitemap.xml`, `robots.txt`.
- JSON-LD `@graph`: Organization, WebSite, Product (name, brand, image, price 140 EGP, availability). Visible Arabic and English summary text for crawlers and AI answer engines, with the label claim only and no invented ratings, reviews or certifications.
- `robots.txt` still disallows everything for the private preview. `robots.launch.txt` is the launch version (allows Googlebot plus OAI-SearchBot, Claude-SearchBot and PerplexityBot).

## Launch flip
`./launch.sh your-domain.com` in the repo root replaces `YOUR-DOMAIN.example` in `index.html` and `sitemap.xml`, removes the `noindex` meta, and swaps `robots.txt` for `robots.launch.txt`. One command, then commit and deploy. Do not run it until the owner approves going public.

## Legal pages (draft)
`privacy.html` and `terms.html` describe only what the code actually does: what is stored, who sees it, how long, the cookies set, and how to delete an account. The terms state the label claim, that the product is not a medicine, the 140 EGP price, cash on delivery, and phone confirmation before shipping. They do not invent a company name, address, registration or return policy. Before launch the owner must fill `[CONTACT-EMAIL]`, `[DELIVERY-TIME]`, `[DELIVERY-FEE]` and `[RETURNS-POLICY]`, and have the wording reviewed.

## Handing the project over
Transfer: both GitHub repos, the Firebase project (add the buyer as Owner, then remove the seller), the Hugging Face and hosting accounts if desired, and rotate the admin password. Revoke the GitHub classic token used for builds.

<!-- bounded-hill-climbing:v1 -->
## Bounded Hill Climbing — every stage + final whole

Core: [skills/bounded-hill-climbing/SKILL.md](skills/bounded-hill-climbing/SKILL.md). This repo uses bounded
candidate tournaments at every meaningful stage and again on the final whole:
diverse candidates → frozen objective + hard gates → cheap screening → diverse
beam/Pareto → one-lever refinement → keep only measured improvement above noise →
ledger → final-whole climb. Micro budget = 3 candidates/beam 2/1+1 rounds.
Standard = 5–8 screened to beam 3, max 2 refinement rounds/stage + max 3 final
rounds. Deep only by explicit owner order. Stop on target, 2 no-keep rounds,
marginal gain/noise, evaluator disagreement, or cap — never very long loops.

- **Domain:** store
- **Stage map:** offer/hero → product visual/trust → order drawer friction → returns/SEO → final real order-path whole
- **Every existing skill** carries a skill-specific Bounded Hill-Climb Contract.
- **Ledger:** `docs/hill-climb-ledger.md`.
