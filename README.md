# RinKram — front-end build

A mobile-first marketing-and-product site for RinKram, a neutral public rail for honest loans in India.
**Frontend only.** No backend, no auth, no payments, no network calls to any own API.

## Run
`cd frontend && yarn install && yarn start`

## Where things live
- `src/data/*.js` — all mock content: `lenders.js` (lenders + generated products), `brokers.js`, `instruments.js`, `plans.js`, `nav.js`, `constants.js`.
- `src/services/index.js` — thin data layer (`getLenders()`, `getProducts()`, `saveWaitlist()` ...). Swap bodies for API calls later; components never fetch.
- `src/store/index.js` — localStorage hooks, theme, demo role, overlay state.
- `src/pages/*` and `src/pages/demo/*` — routes. `src/components/*` — layout, ui kit, directory cards, demo shared parts.
- Smooth scroll uses Lenis; motion uses Framer Motion; reduced-motion is respected.

## To change mock data
Edit `src/data/lenders.js` (the `RAW` array; one string per product: `type|aprMin|aprMax|feePct|tenureMin|tenureMax`). Ranks are computed from it.

## localStorage keys
`rinkram_waitlist` (contact / waitlist entries), `rinkram_theme`, `rinkram_demoRole`, `rinkram_demo_apply`, `rinkram_saved`, `rinkram_mask`, `rinkram_policy`, `rinkram_resdex`, `rinkram_foreclosure_chk`. The contact page has a "Clear on-device data" control for the waitlist.

## Truthfulness reminders
- All rates, fees, tenures, approval odds and ranks are **illustrative sample data**. Not live offers, not advice, not a sanction.
- Rank cannot be bought. Listing / Resdex spend never changes rank.
- **Borrower core must stay free** (directory, personalised rank, one-form apply, masked contact). Founder note: the recommended default is core loan tools free, Credit Readiness Coach optional ("Subject to legal review"); a different packaging may be chosen later.
- No login fee, no processing fee payable to RinKram, no pay-to-apply. A full bureau CIR is never shown or forwarded.
- Pricing figures are PRD v2 planning estimates, not a live tariff.
- Built in JavaScript (JSX), not TypeScript, to fit the existing CRA scaffold; data shapes follow the brief's schemas.

## Iteration 2 notes
- Single light premium theme (no dark mode, no toggle). Tokens in `src/index.css` `:root`; Tailwind semantic colours read from them.
- Type: Inter for UI and headings; Fraunces only for the home hero headline and the wordmark; IBM Plex Mono for ranks and figures.
- Logos: `LogoMark` (`src/components/directory/cards.jsx`) tries `public/logos/{slug}.png`, then the Google favicon helper, then a monogram. Sample entities always use a monogram. Drop real files into `public/logos/` to override.
- The partner file-search product is now **RinDex by RinKram** (`/rindex`, `/demo/rindex`; old `/resdex` URLs redirect).
- Home has a new before/after section (`src/components/home/BeforeAfter.jsx`); complaint cards are paraphrased themes, not quotes.
- Part B: sample conversational search (mock, client-only). Counters in localStorage: `rinkram_search_count_borrower` (home hero) and `rinkram_search_count_partner` (brokers + product pages, shared). 3 free, then an upgrade modal and redirect to `/pricing#borrowers` or `#partners`. Reset controls sit under each search box. Partner company choice: `rinkram_partner_company`.
- Logos live in `public/logos/`; `src/data/logoFiles.js` maps slug to filename.
