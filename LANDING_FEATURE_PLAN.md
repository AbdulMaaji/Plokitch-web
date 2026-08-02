# Plokitch Landing Page Refactor — Execution Plan
## WhatsApp-First MVP — Task Allocation

**Core message:** Discover food on Plokitch → DM Plokitch on WhatsApp → Plokitch confirms and sends the order to the vendor → vendor prepares, pickup/delivery arranged → Plokitch powers discovery, payments, and communication, standing between customers and vendors for trust.

---

## 1. Role scope

| Person | Scope |
|---|---|
| **Abdul** | Backend, infrastructure, Termii business registration/sender ID approval, WhatsApp AI responder backend config, Paystack coordination, environment constants that require external accounts (e.g. `TERMII_NUMBER`) |
| **Nasir** | Landing page frontend — all page/component work in `src/pages/landing/` and `src/components/landing/`, vendor profile and card build-out, per-phase TS/ESLint/build validation |
| **Muhammad** | Termii integration templates — SMS/WhatsApp copy for OTP, order confirmation, vendor-accepted, order-ready, and payment-confirmation messages; template submission/testing against Termii |

---

## 2. Core facts (single source of truth)

| Fact | Value | Status | Owner |
|---|---|---|---|
| Plokitch WhatsApp/concierge number | `2349138652813` (E.164) | ✅ live | — |
| WhatsApp community link | `https://chat.whatsapp.com/HQhPuZcwVss3cTJQ0O3wJR` | ✅ live | — |
| Termii outbound sender number | `TERMII_NUMBER` placeholder | ⏳ pending | Abdul |
| WhatsApp AI responder model | GPT-5 Mini Precise (via Termii contact) | ⏳ backend | Abdul |
| Payments | Paystack (off-page, via API) | 🔜 | Abdul |
| Delivery/logistics/riders/tracking | Deferred | ❌ do not build | — |

---

## Phase 0 — Foundation

| # | Task | Owner | Notes |
|---|---|---|---|
| 0.1a | Register/verify Termii business account, confirm outbound sender number | Abdul | Blocks `TERMII_NUMBER` value |
| 0.1b | Add `whatsapp` field to `VendorProfile` type; add `PLOKITCH_WHATSAPP` and `TERMII_NUMBER` constants (`constants.ts`) | Nasir | `TERMII_NUMBER` stays `null` until Abdul provides it |
| 0.1c | Populate `whatsapp` field for each vendor in `VENDORS`; flag vendors missing real numbers | Nasir | Real numbers sourced via vendor onboarding (Dalhatu's pilot contact) where available |
| 0.2 | Build `src/lib/whatsapp.ts` (`waLink`, `orderPrefill`, `conciergePrefill`) | Nasir | Keep pure — no direct import of concierge number |
| 0.3 | Build `WhatsAppOrderButton.tsx` component | Nasir | Font Awesome `faWhatsapp`, matches `pk-btn-primary`/`pk-btn-secondary` |
| 0.4 | Validate: `tsc --noEmit`, `eslint`, `npm run build` | Nasir | Gate before Phase 1 |

---

## Phase 1 — Vendor discovery (WhatsApp-first)

| # | Task | Owner | Notes |
|---|---|---|---|
| 1.1 | `Vendors.tsx` — hero copy + 3-step strip (Browse → Order on WhatsApp → Chat/pay/pickup) | Nasir | No delivery language |
| 1.2 | `VendorCard.tsx` — add `WhatsAppOrderButton` to card footer | Nasir | |
| 1.3 | `VendorProfile.tsx` — add `WhatsAppOrderButton` (top + final CTA), rewrite "How it works" | Nasir | Sequence: Discover → Order on WhatsApp → Vendor confirms (SMS/WhatsApp via Termii) → Pay (Paystack) → Pickup/vendor-arranged delivery |
| 1.4 | Confirm exact wording for "Vendor confirms" step matches actual Termii notification copy | Muhammad | Coordinate with Nasir before he finalizes 1.3 copy |
| 1.5 | Copy audit — remove rider/delivered/tracking/zone language from vendor `story`/testimonials (`constants.ts`) | Nasir | Replace with "pickup or delivery arranged with the vendor" |
| 1.6 | Validate: `tsc --noEmit`, `eslint`, `npm run build` | Nasir | |

---

## Phase 2 — Homepage

| # | Task | Owner | Notes |
|---|---|---|---|
| 2.1 | Hero — primary CTA "Browse Vendors", secondary "Take a Quick Survey", new subline | Nasir | |
| 2.2 | `ORDER_SECTION` — replace email form with WhatsApp concierge flow (`window.open(waLink(...))`) | Nasir | Frontend trigger only |
| 2.2b | Confirm AI responder is live and reachable on `PLOKITCH_WHATSAPP` before this ships | Abdul | Backend dependency for 2.2 |
| 2.3 | Remove delivery-zones info panel (`ORDER_SECTION.infoLines`/`infoTitle`) | Nasir | |
| 2.4 | New "How Plokitch Works" section (4 steps) in `plokitchHomeSpec.ts` | Nasir | |
| 2.5 | Rewrite `TESTIMONIALS` and `TESTIMONIAL_SECTION` quotes (remove rider/tracking/fee mentions) | Nasir | |
| 2.6 | Keep category/product cards pointing to vendor pages | Nasir | No checkout links |
| 2.7 | Validate: `tsc --noEmit`, `eslint`, `npm run build` | Nasir | |

---

## Phase 3 — Vendor onboarding

| # | Task | Owner | Notes |
|---|---|---|---|
| 3.1 | `JoinUs.tsx` — remove rider/fleet options and unused icon imports | Nasir | |
| 3.2 | Add required **WhatsApp Number** field; replace delivery-zone `<select>` with **Service Area** text field | Nasir | |
| 3.3 | Update success block / "What Happens Next" copy — WhatsApp-first onboarding, OTP verify → listed → orders via WhatsApp | Nasir | Link to surveys page, not "Get the App" |
| 3.4 | Draft OTP verification message template for vendor onboarding | Muhammad | Feeds into 3.3 copy accuracy |
| 3.5 | Implement OTP send/verify flow via Termii (backend) | Abdul | Backend dependency — not a landing-page task, but blocks 3.3 going live |
| 3.6 | Validate: `tsc --noEmit`, `eslint`, `npm run build` | Nasir | |

---

## Phase 4 — Communication layer

| # | Task | Owner | Notes |
|---|---|---|---|
| 4.1 | Draft message templates: order confirmation, vendor accepted, order ready, payment confirmation, OTP | Muhammad | Core Termii template deliverable |
| 4.2 | Submit templates to Termii for approval; test delivery (SMS + WhatsApp) | Muhammad | |
| 4.3 | Wire backend triggers (order events → Termii send) | Abdul | Depends on 4.2 approval |
| 4.4 | Build "How we keep you informed" section on landing page (`Home.tsx`/`Download.tsx`, `plokitchHomeSpec.ts`) | Nasir | Content sourced from Muhammad's approved template list |
| 4.5 | Add note: AI assistant (GPT-5 Mini Precise) answers on Plokitch WhatsApp line | Nasir | Confirm final wording with Abdul |
| 4.6 | Validate: `tsc --noEmit`, `eslint`, `npm run build` | Nasir | |

---

## Phase 5 — Contact & footer

| # | Task | Owner | Notes |
|---|---|---|---|
| 5.1 | `Contact.tsx` — add primary `WhatsAppOrderButton`/CTA, keep email secondary | Nasir | |
| 5.2 | Update `CONTACT_SUBJECTS` — remove "Rider / Delivery", add "WhatsApp Ordering" | Nasir | |
| 5.3 | Footer — add WhatsApp link to `socials` (`plokitchHomeSpec.ts`) | Nasir | |
| 5.4 | Confirm support-line response templates (auto-replies) for WhatsApp contact CTA | Muhammad | Optional but recommended for consistency |
| 5.5 | Validate: `tsc --noEmit`, `eslint`, `npm run build` | Nasir | |

---

## 3. Owner workload summary

| Owner | Primary responsibility | Task count (approx.) |
|---|---|---|
| **Abdul** | Termii registration, sender number, AI responder backend, OTP backend flow, Paystack coordination | 5 backend/infra items across Phases 0, 2, 3, 4 |
| **Nasir** | All landing page components, pages, constants, copy implementation, and per-phase validation | Majority of frontend tasks across all 6 phases |
| **Muhammad** | Termii message template drafting, wording accuracy, submission and delivery testing | 5 template items across Phases 1, 3, 4, 5 |

Note: Nasir's count is naturally higher because this refactor is frontend-heavy — Abdul and Muhammad's tasks are fewer but are hard blockers (Termii approval, AI responder, OTP backend) that gate whether Nasir's finished UI can actually go live. Treat Phase 0.1a (Termii registration) and Phase 4.1–4.2 (template drafting/approval) as the critical path — start these in parallel with Phase 0/1 frontend work rather than after it.

---

## 4. Cross-cutting rules

- No inline `wa.me` URLs anywhere — always through `src/lib/whatsapp.ts`.
- Customers never DM vendors. Every customer-facing "Order on WhatsApp" CTA DMs `PLOKITCH_WHATSAPP`; vendor `whatsapp` fields are internal only (Plokitch forwards confirmed order details there).
- No references to riders, fleets, tracking, delivery zones, or checkout — except "pickup or delivery arranged with the vendor".
- Prices stay as `"Prices coming soon in app"` placeholders.
- UI icons via Font Awesome/lucide-react — no emojis in the web UI.

## 5. Explicitly deferred (never on the landing page)
Logistics, delivery optimization, rider management, driver onboarding, tracking, route optimization, fleet management, checkout UI, cart, pricing engine.

## 6. Acceptance criteria (per phase)
No TS errors, no ESLint errors, `npm run build` succeeds, existing routes preserved, responsive UI maintained, consistent design language, no logistics references (unless describing vendor-arranged delivery).

## 7. Progress tracker

| Phase | Status |
|---|---|
| Phase 0 — Foundation | ☑ Done (0.1b/0.1c/0.2/0.3/0.4) |
| Phase 1 — Vendor discovery | ☑ Done (1.1–1.3, 1.5, 1.6) · 1.4 wording pending Muhammad's Termii templates |
| Phase 2 — Homepage | ☑ Done (2.1–2.7; 2.2b pending Abdul's AI responder) |
| Phase 3 — Vendor onboarding | ☑ Done (3.1–3.3, 3.6) · 3.4 OTP template (Muhammad) & 3.5 OTP backend (Abdul) pending |
| Phase 4 — Communication layer | ☑ 4.4 done (placeholder copy, revise after Muhammad's templates) · 4.5 pending Abdul's AI wording · 4.1–4.3 Muhammad/Abdul |
| Phase 5 — Contact & footer | ☑ Done (5.1–5.3, 5.5) · 5.4 auto-replies (Muhammad) pending |
