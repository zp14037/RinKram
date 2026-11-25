# RinKram — PRD (front-end build)

## Original problem statement
Mobile-first, production-quality marketing + product website for RinKram, a neutral public rail for honest loans in India. Frontend only (no backend/auth/payments); local mock data behind a services layer; full public layer plus interactive demos (personalised rank, one-form apply, masked contact, copilot, borrower/DSA/lender dashboards, Resdex, lender portal). Tagline: "One form. One file. Masked number. The honest rank." Dark luxury midnight + violet + champagne gold; Fraunces / Manrope / IBM Plex Mono. User choices: English only; aesthetic English wordmark + SVG mark/favicon; awwwards-level motion (Lenis, masked line reveal, parallax, marquee).

## Architecture
React (CRA, JSX), react-router, framer-motion, lenis, tailwind, sonner. `src/data/*` mock data, `src/services/index.js` data layer, `src/store` localStorage hooks, `src/pages` + `src/pages/demo`, `src/components/{layout,ui,directory,demos}`. README at /app/README.md.

## Personas
Borrower, DSA/broker, lender ops, curious investor.

## Implemented (2026-07)
- Home with kinetic masked headline, 3D/parallax hero visual, marquee, bento, placeholder stats, FAQ, waitlist
- Mega menu (5 tabs, keyboard), mobile drawer, sticky CTA with footer observer, light/dark theme
- Directory (31 lenders, URL-synced filters, compare, why-this-rank), lender profiles, 60+ sample products, loan-type views
- Instruments (8), brokers (14), investors, private lenders, Resdex, how-it-works, trust, contact, disclaimer, 404
- Pricing (audience tabs, billing toggle, comparison, FAQ, waitlist modal, no checkout)
- 9 demo routes working on mock data
- Tests: iteration_1 passed; header overflow at 1024/1280 fixed.

## Backlog
- P1: Always-visible (disabled) "Clear on-device data" and Revoke buttons for discoverability
- P2: TypeScript migration; OG image as PNG; more lender content; Lighthouse pass

## Iteration 2 (2026-07)
- Single light premium theme; theme toggle removed; Inter UI/headings, Fraunces only for home hero + wordmark.
- LogoMark (local file -> favicon helper -> monogram); 11 new lenders (42 total); logo strip; trademark line.
- Resdex renamed RinDex (/rindex, /demo/rindex, redirects); no Naukri/Resdex copy.
- Home before/after section with paraphrased complaint cards. Tested: iteration_2 clean.
- Backlog: drop real logo files into public/logos/; always-mounted disabled Revoke / Clear buttons.

## Iteration 3 (2026-07)
- Real logos installed in public/logos (33 files), mapped in src/data/logoFiles.js.
- Part B: mock conversational search. Borrower ask bar (home hero only) and sticky PartnerSearchPanel (/brokers, /products, /products/:slug, /loans/:type). 3 free searches per type (localStorage), upgrade modal, redirect to /pricing#borrowers or #partners; pricing reads hash. No LLM, no backend. Tested: iteration_3 clean.
