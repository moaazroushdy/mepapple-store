# Mepapple storefront

Single-page, Arabic-first (RTL) storefront for Mepapple (140 EGP, cash on delivery only), with an English toggle.
Four scroll scenes, a 3D bottle (three.js, TRELLIS shape + real label photos), and an order drawer that writes to Firestore.

## Files
- `index.html`, `style.css`, `app.js`: the whole site, no build step.
- `bottle3d.js`: bundled three.js renderer (source in `tools/bottle3d.src.js`, rebuild with `npx esbuild tools/bottle3d.src.js --bundle --minify --format=esm --outfile=bottle3d.js` after installing `three`).
- `img/`: plates, label atlas (`bottle-atlas.jpg`), 3D model (`bottle.glb`), thumbnails.
- `firebase-config.js`: public web config of the Firebase project `mepapple-store` (not a secret).
- `firestore.rules`: security rules (see HANDOVER.md).
- `tools/`: scripts that generated the island/water plates.

## Run locally
`python3 -m http.server 8000` then open http://localhost:8000. Add `?2d=1` to force the 2D fallback.

## Deploy (Firebase Hosting)
1. `npm i -g firebase-tools && firebase login`
2. `firebase use mepapple-store`
3. `firebase deploy --only hosting,firestore:rules`
Any static host works too (Netlify, Cloudflare Pages, Surge). Remove the `noindex` meta tag in `index.html` at launch.

See HANDOVER.md for security, known gaps and what is not production-ready.
