# Mepapple storefront

Single-page, Arabic-first (RTL) storefront for Mepapple (125 EGP, cash on delivery only), with an English toggle.
Four scroll scenes, a 3D bottle (three.js, TRELLIS shape + real label photos), and an order drawer that writes to Firestore.

## Files
- `index.html`, `style.css`, `app.js`: the whole site, no build step.
- `bottle3d.js`: bundled three.js renderer (source in `tools/bottle3d.src.js`, rebuild with `npx esbuild tools/bottle3d.src.js --bundle --minify --format=esm --outfile=bottle3d.js` after installing `three`).
- `img/`: plates, label atlas (`bottle-atlas.jpg`), 3D model (`bottle.glb`), thumbnails.
- `accounts.js`: customer accounts (Firebase Auth email/password, `users/{uid}` profile, one-click order, order history). Loaded lazily when the order drawer opens.
- `analytics.js`: GA4 with Consent Mode v2. `GA_ID` is set to the live measurement ID; empty it to turn analytics and the consent banner off.
- `firebase-config.js`: public web config of the Firebase project `mepapple-store` (not a secret).
- `firestore.rules`: security rules (see HANDOVER.md).
- `tools/`: scripts that generated the island/water plates.
- `launch.sh`, `robots.launch.txt`: the one-command launch flip (real domain, drop `noindex`, allow crawlers).
- `sitemap.xml`, `robots.txt`: SEO files. `robots.txt` currently blocks all crawlers while the site is private.

## Run locally
`python3 -m http.server 8000` then open http://localhost:8000. Add `?2d=1` to force the 2D fallback.

## Deploy (Firebase Hosting)
1. `npm i -g firebase-tools && firebase login`
2. `firebase use mepapple-store`
3. `firebase deploy --only hosting,firestore:rules`
Any static host works too (Netlify, Cloudflare Pages, Surge). At launch run `./launch.sh your-domain.com`; it sets the real domain everywhere and removes the `noindex` meta. Do not remove `noindex` before the owner approves going public.

See HANDOVER.md for security, known gaps and what is not production-ready.


Products (2026-12-18): Mepapple 125 EGP, Mepatendo 330 EGP. Both shown with interactive 3D GLB models (`img/mepapple.glb`, `img/mepatendo.glb`); order drawer product selector sets unit price/total.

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

## First-Time-Right Art (owner order 2026-12-19)
Mandatory before any art/visual production in this repo: read and apply
`docs/FIRST_TIME_RIGHT_ART.md` — style bible + proof frame, 5–8 art-direction
candidates screened to beam 3, blind pairwise finalists, beauty rubric
avg>=8/no axis<7, Docker-terminal golden anchor, no full render/build before
proof frame passes, predicted-vs-owner-verdict ledger. Openings: 5–8 candidates,
muted first-2s topic+stakes+open question. Every transition declares intentional
SFX or deliberate silence with reason in the SFX ledger; QC fails missing declarations.

<!-- incomplete-list-open-loop:v1 -->
## Incomplete-List Open Loop (owner order 2026-12-19)
Where a list/table/checklist genuinely fits, consider the empty-table
retention pattern (`skills/incomplete-list-open-loop/SKILL.md`): Frame 0
shows a titled incomplete table/list/scale with named rows, muted-readable
(topic + stakes + open question in 2s, presentation-opening and
process-first compatible); rows fill one by one on beats, strongest/verdict
row last, completed table held at the end. Adaptation here: proof/benefit checklist fills; prices/claims exact.
Declare row count + fill times in the brief/plan; every promised row paid
off, no fake/padded rows, safe-zone/168px readability, SFX or deliberate
silence per row fill. Bounded hill-climb tournament on list title, row
order, fill timing; measure stayed/VVSA, APV/completion, rewatch, share/save
vs comparable work, one variable per test. Evidence: Logan Forsyth breakdown
(8.3M -> 43.9M creator-reported repost example, not controlled proof).

## Abdo Builds Things skills in this pipeline (owner order 2026-12-19)

Extracted by studying the Abdo Builds Things channel; canonical source: https://github.com/moaazroushdy/abdo-builds-things-skills (money figures there are the creator's claims pre-expenses, never profit promises). Invoke each skill at its pipeline stage, not as parked files:

- `skills/abdo-builds-things/build-for-one-real-person/SKILL.md` — discovery/MVP scope: one real person, scattered-data pain, silent test before scaling.
- `skills/abdo-builds-things/guides-lead-magnet/SKILL.md` — publish/distribution stage: every video/experiment becomes a tools page + calculator that captures leads.
- `skills/abdo-builds-things/ai-ad-sample-outreach/SKILL.md` — offer/outreach stage: 10s sample for a chosen brand before pitching a full paid ad.
- `skills/abdo-builds-things/revision-pricing-credits/SKILL.md` — quote stage before production, and at every client change request (price what a revision regenerates).
- `skills/abdo-builds-things/agent-qc-before-delivery/SKILL.md` — pre-delivery gate: contact sheet, reference comparison, invented-items file before owner sees output.

Hard gates stay: approved start/proof frame before render, agent QC before delivery, break-even math before production spend, no invented numbers.
