# AGENTS.md — Plokitch Web (Landing Site)

## Scope (important)
The only thing in scope for this project is the **landing page and what's on it**:
`/` (home), `/category`, `/vendors` + `/vendors/:slug`, `/blog` + `/blog/:slug`, `/about`,
`/contact`, `/join`, `/surveys`, `/terms`, `/privacy`, `/menu`.

The marketplace/ordering product — the Plokitch Android app, `plokitch-api`
(Fastify/Drizzle), and `plokitch-dashboard` (Next.js) — is **out of scope** for this
repo. Do not refactor, edit, or audit that code. This repo is marketing/discovery
surface only.

## Product model (decision made)
- Phase 1 = prove demand. Customers discover vendors on this site, then **DM
  Plokitch on WhatsApp** (the concierge). Customers never DM vendors directly.
- Plokitch handles the business in the WhatsApp chat: it stands between the
  customer and the vendor. Once an order is confirmed, Plokitch sends the order
  details to the vendor for preparation; the vendor arranges pickup or delivery.
  Plokitch is the intermediary — faster business and trust building.
- Termii is the communication layer: OTP verification + SMS/WhatsApp message
  notifications (no such code lives in this repo — it will live in the API).
- WhatsApp responses are answered by an AI concierge model (GPT-5 Mini Precise)
  on Termii-provided contact. Termii's own number is **not yet available** — use
  the `TERMII_NUMBER` placeholder constant until it is.
- Plokitch actual phone number (WhatsApp/concierge): **2349138652813** (E.164).
  Centralize as `PLOKITCH_WHATSAPP` — never hardcode `wa.me` links inline.
- All customer-facing "Order on WhatsApp" CTAs DM `PLOKITCH_WHATSAPP`, never a
  vendor number. The `whatsapp` field on vendors is internal (Plokitch forwards
  order details there); it is not a customer-facing link.
- Delivery/logistics/riders/fleets/tracking are **deferred** until demand is proven.
  Do not build delivery UI or claims.

## Landing page conventions
- No code comments. No UI emojis — use Font Awesome icons
  (`@fortawesome/*` installed) or lucide-react, never emojis in the web UI.
  (Exception: the copy-to-clipboard `SHARE_TEXT` keeps emojis exactly as user
  specified.)
- Plokitch = "Plo" (Explore) + "kitch" (Kitchen) → "Exploring Kitchens". Keep the
  tone of voice warm, trustworthy, and empowering:
  - Use "Explore"/"Discover" (never "Search"/"Browse" for consumers).
  - Call vendors "Kitchens"/"Chefs" (nav label = "Kitchens", page = "Kitchen
    Profile", "Meet the Chef"). Use "Verified"/"Trusted" for listings.
  - Use "Seamless"/"Instant" for ordering ("order seamlessly on WhatsApp").
  - Elevate vendors: "You bring the passion, we bring the customers."
- WhatsApp ordering is NOT live yet. Every customer-facing order CTA renders as a
  disabled "Coming Soon" button — pass `comingSoon` to `WhatsAppOrderButton`; do
  not re-enable ordering until launch. The Home "Ready to Order?" panel explains
  the future flow (message Plokitch → confirm/pay → kitchen prepares → pickup/
  delivery). Support chat (Contact page) stays live.
- Prices stay as placeholders: `PRICE_PLACEHOLDER` / `PRICE_RANGE_PLACEHOLDER` /
  `DELIVERY_FEE_PLACEHOLDER` = `"Prices coming soon in app"`.
- Routes come from `ROUTES` in `src/components/landing/constants.ts` (only
  `download: "/surveys"` — no `/download` route). Note: `NAV_LINKS` is duplicated
  in both `constants.ts` and `plokitchHomeSpec.ts`; keep in sync.
- Surveys hub page: `src/pages/landing/Download.tsx`. Survey choice cards link to
  dedicated per-survey pages (`SurveyPage.tsx`, routes `/surveys/vendor-part-1`,
  `/surveys/vendor-part-2`, `/surveys/consumer`); survey data lives in
  `src/components/landing/surveysSpec.ts`. WhatsApp community link:
  `https://chat.whatsapp.com/HQhPuZcwVss3cTJQ0O3wJR`.
- Brand tokens in `constants.ts` (`BRAND`), layout/tokens in `plokitchHomeSpec.ts`.

## Commands
- Dev: `npm run dev` (port 3000)
- Build: `npm run build`
- Lint: `npm run lint` (or `npx eslint <file>`)
- Typecheck: `npx tsc --noEmit`
- Tests: `npm run test`

Run lint + typecheck after edits.

## Key files
- `src/components/landing/constants.ts` — vendors, menus, blog posts, routes, links
- `src/components/landing/plokitchHomeSpec.ts` — home page copy/sections
- `src/pages/landing/Download.tsx` — surveys hub (survey choice cards, Early Access)
- `src/pages/landing/SurveyPage.tsx` — dedicated page for each embedded Tally form
- `src/pages/landing/Home.tsx` — home sections incl. order request form
- `src/pages/landing/Vendors.tsx` / `VendorProfile.tsx` / `VendorCard.tsx` — vendor
  directory + profile
- `src/pages/landing/JoinUs.tsx` — vendor/chef/rider/fleet applications
- `src/pages/landing/Contact.tsx` — contact form

See `LANDING_FEATURE_PLAN.md` for the roadmap.
