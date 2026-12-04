# Handover and honest status

## What works (tested in headless Chrome, 320 to 2560 px wide)
- Four scenes, wheel/touch/keyboard navigation, Arabic RTL default and EN toggle, reduced-motion mode.
- Order drawer writes to Firestore collection `orders`. A real test order was placed from the live preview and the success message showed.
- Falls back to a 2D bottle render if WebGL or the .glb fails.

## Data model (`orders`)
name, phone, governorate, address, qty, unitPrice (140), total, notes ("Cash on delivery"), status ("new"), lang, createdAt (server timestamp).

## Security rules audit (checked against the live project)
Verified by REST calls with only the public API key:
- Listing/reading `orders` anonymously: denied.
- Creating an order with an extra field, status other than "new", or qty 999: denied.
- Reading any other collection: denied. `products` is public-read, admin-write.
- Firebase Auth public sign-up: disabled (only the admin user exists).
- Reads, updates and deletes of orders: only the admin UID.

## Not production-ready (real gaps)
1. No spam or rate protection. Anyone with the public API key can create valid-looking orders in bulk. Fix: Firebase App Check (reCAPTCHA Enterprise) with enforcement, or a Cloud Function (Blaze plan) with per-IP limits and a honeypot.
2. `unitPrice`, `total`, `createdAt` and `notes` are not validated by the rules, so a client can send a wrong price. Admin must treat qty and phone as the truth and recompute totals. Fix: add rules `d.unitPrice == 140 && d.total == d.unitPrice * d.qty && d.createdAt == request.time`.
3. Phone format is only length-checked. No Egyptian-number regex server side, no duplicate-order detection.
4. No customer notification (no email, WhatsApp or SMS on new order). Admin must open the admin site to see orders.
5. The 3D bottle comes from an AI-generated mesh (TRELLIS) with the real label photos projected on. Its silhouette is approximate and slightly lumpy at the base and cap. A proper CAD or photogrammetry model would be better for a premium sale.
6. Product images are the owner's two label photos and generated island plates. No product photography set, no real lifestyle photos.
7. No analytics, no cookie notice, no privacy policy or terms page. Required before selling to the public, especially since the site collects names, phones and addresses.
8. No automated test suite in the repo. Checks were run with ad hoc Playwright scripts.
9. Wording is limited to the label claim "Contributes to normal formation of red blood cells and haemoglobin". Any additional health wording needs a regulatory review (Egypt NFSA, label reg. no. as printed on the pack).
10. Hosting: the preview is on a free Surge subdomain. A custom domain, HTTPS with HSTS and real hosting plan are needed for launch. Remove the `noindex` tag only on the owner's go-ahead.
11. Firebase is on the free Spark plan under a personal Google account. Quotas and ownership must be transferred to the buyer.
12. Admin: sign-in and order management were built but only the login screen was verified at the time of writing; see the admin repo.

## Handing the project over
Transfer: both GitHub repos, the Firebase project (add the buyer as Owner, then remove the seller), the Hugging Face and hosting accounts if desired, and rotate the admin password. Revoke the GitHub classic token used for builds.
