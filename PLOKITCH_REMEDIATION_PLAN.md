# Plokitch Remediation Plan

## Guiding Principles
- Fix Customer App fully before touching Vendor App.
- Fix Vendor App fully before touching Delivery App.
- No mock data in any file imported by a production component.
- Every API call must hit a real endpoint or return a typed error.
- All auth checks must be enforced — no bypasses.

---

## Sprint 0 — Foundation (prerequisites)
- **DB connection verified:** `plokitch-api/.env` has real `DATABASE_URL`/`DIRECT_URL`; run `npm run db:push` against staging Supabase and confirm tables exist.
- **Env templating:** Add to `plokitch-api/.env.example`: `PAYSTACK_SECRET_KEY`, `PAYSTACK_PUBLIC_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`, `EMAIL_REPLY_TO`, `INTERNAL_API_SECRET`. Add `.env.example` for `plokitch-web` (`VITE_API_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_ADMIN_URL`, `VITE_PAYSTACK_PUBLIC_KEY`) and `plokitch-dashboard`.
- **Auth bypass:** Confirm `INTERNAL_API_SECRET` is set to a strong random value in every environment; fail-fast on boot if empty while the bypass is enabled.
- **API base URL:** Confirm `VITE_API_URL` points at the real backend per environment (not hardcoded localhost in prod builds).
- **Paystack keys:** Provision Paystack test keys; configure webhook URL on the public staging API (`/api/payments/webhook`).
- **Shared pricing module:** Create `plokitch-api/src/lib/pricing.ts` exporting the 5-zone fee table and a `resolveDeliveryFee(zone|coords)` function — consumed by checkout, order creation, and rider payout.

---

## Sprint 1 — Customer App Fixes

### Fix: Paystack Payment Integration
- **Action:** Replace the fake card form in `Checkout.tsx` with a Paystack flow. Add backend `plokitch-api/src/routes/payments.routes.ts` with `POST /api/payments/initialize` (creates Paystack transaction for `finalAmount`, returns `authorization_url` + `reference`, stores `paymentRef` on the order with `paymentStatus:"pending"`) and `POST /api/payments/webhook` (verifies Paystack signature, sets `paymentStatus:"paid"`, then flips order to `confirmed`). In `handlePlaceOrder`, create the order first, then initialize payment and redirect/inline-checkout via Paystack; only treat the order as placed after webhook/verify confirms.
- **Files to edit:** `src/pages/customer/Checkout.tsx`, `plokitch-api/src/routes/orders.routes.ts`, `src/index.ts` (register route).
- **New files needed:** `plokitch-api/src/routes/payments.routes.ts`, `plokitch-api/src/lib/paystack.ts`.
- **Acceptance criteria:** A test-mode Paystack transaction completes; the order's `paymentStatus` becomes `paid` via webhook; an unpaid order can never reach `confirmed`.
- **Effort:** XL

### Fix: Delivery-Zone Pricing in Checkout & Order
- **Action:** Compute delivery fee from `src/lib/pricing.ts` based on the customer's address zone (or kitchen→delivery distance), show it as a line item in `Checkout.tsx`, include it in `finalAmount`, and persist `deliveryFee` in `POST /api/orders` (recompute server-side; never trust client).
- **Files to edit:** `Checkout.tsx`, `orders.routes.ts`, `src/lib/pricing.ts`.
- **New files needed:** none (module created in Sprint 0).
- **Acceptance criteria:** Each of the 5 zones yields the correct fee; `order.deliveryFee` persists; total = items + fee + priority surcharge.
- **Effort:** M

### Fix: Tracking ETA + Remove Demo Mock
- **Action:** Remove the `demo-*` branch in `location.routes.ts`. Replace hardcoded `"Arriving in 12 mins"` with an ETA derived from rider→delivery distance or `order.estimatedDelivery`.
- **Files to edit:** `location.routes.ts`, `LiveTrack.tsx`.
- **Acceptance criteria:** No London coords reachable; ETA reflects real data.
- **Effort:** S

### Fix: CustomerProfile bugs
- **Action:** Change `order.totalPrice` → `order.totalAmount`; wire "Use Current Location" to `navigator.geolocation`; either implement or hide "Payment Methods" / "Notification Preferences" buttons.
- **Files to edit:** `CustomerProfile.tsx`.
- **Acceptance criteria:** Order totals display correctly; location capture uses real GPS; no dead buttons.
- **Effort:** S

---

## Sprint 2 — Vendor App Fixes

### Fix: Per-Transition Authorization
- **Action:** In `PATCH /api/orders/:id/status`, enforce that only the owning chef may set `confirmed/preparing/ready`, only the assigned rider may set `picking/delivering/completed`, and validate legal state ordering.
- **Files to edit:** `orders.routes.ts`.
- **Acceptance criteria:** A chef cannot mark `delivered`; a rider cannot mark `preparing`; illegal jumps rejected with typed error.
- **Effort:** M

### Fix: ChefAnalytics real data
- **Action:** Replace `Math.random()` revenue history with a real `GET /api/vendors/me/analytics` endpoint (monthly revenue from completed orders); compute return-rate and avg prep-time from data or remove the widgets. Implement or remove "DOWNLOAD PDF"/date-range.
- **Files to edit:** `ChefAnalytics.tsx`, `vendors.routes.ts` (+ new analytics endpoint).
- **New files needed:** none.
- **Acceptance criteria:** Chart reflects real monthly revenue; no fabricated KPIs remain.
- **Effort:** M

### Fix: ChefDashboard / ChefOrders cosmetics
- **Action:** Remove/relabel hardcoded "98%", "8 mins away", "Search Rider…"; wire or hide Export/Filter; drop ignored `stock`/`isPriority` form fields (or add columns + handling).
- **Files to edit:** `ChefDashboard.tsx`, `ChefOrders.tsx`, `ChefMenu.tsx` (and `schema.ts` if keeping stock/priority).
- **Acceptance criteria:** No invented numbers; every control either works or is removed.
- **Effort:** S

### Fix: ChefSettings verification
- **Action:** Confirm which settings persist; wire notification/profile toggles to `PATCH /api/vendors/:id` or `authClient.updateUser`.
- **Files to edit:** `ChefSettings.tsx`.
- **Acceptance criteria:** Toggling a setting survives reload.
- **Effort:** S

---

## Sprint 3 — Delivery Partner App Fixes

### Fix: Real Earnings & Payout System
- **Action:** On order `completed`, increment `riderProfile.totalEarnings` (by the order's real `deliveryFee`) and `totalDeliveries` in `orders.routes.ts`. Add `GET /api/riders/me/earnings` (balance + transaction history). Rewrite `RiderEarnings.tsx` to consume it; gate or implement "Withdraw".
- **Files to edit:** `orders.routes.ts`, `riders.routes.ts`, `RiderEarnings.tsx`.
- **New files needed:** optional `payout` table/migration for withdrawal records.
- **Acceptance criteria:** Completing a delivery increases the rider's real balance by the delivery fee; earnings screen shows DB-backed numbers; no hardcoded arrays.
- **Effort:** L

### Fix: ActiveDeliveries payout + cosmetics
- **Action:** Replace `totalAmount * 0.1` with the order's real `deliveryFee`; compute ETA from coords; wire or hide Phone/Message.
- **Files to edit:** `ActiveDeliveries.tsx`.
- **Acceptance criteria:** Payout equals actual delivery fee; no faked ETA.
- **Effort:** S

### Fix: RiderDashboard stats
- **Action:** Replace hardcoded "₦142.80 / 99% / 4.2h" with values from the earnings endpoint and rider profile, or remove.
- **Files to edit:** `RiderDashboard.tsx`.
- **Acceptance criteria:** Stats reflect real data.
- **Effort:** S

---

## Sprint 4 — Integration & End-to-End Hardening
- Full order lifecycle test: customer places + pays (Paystack test) → webhook marks paid → vendor confirms→prepares→ready → rider accepts→picks up→delivers → customer sees live status throughout.
- Paystack test-mode transaction validated end-to-end including signed webhook on the public staging URL.
- Delivery-zone pricing validated across all 5 zones (₦700/800/1,000/1,200/2,000) with server-side recompute.
- Notifications: order-event email via Resend; add SMS/push provider (or explicitly defer with typed no-op, not console.log).
- Auth & role-guard penetration check: per-transition authz; `INTERNAL_API_SECRET` rotation; confirm admin role check actually runs.
- Remove all dev mocks from production paths: `demo-*` location branch, `seed_mock_invite`, dashboard `todos` scaffold, fabricated analytics proxies.
- Performance & error handling: typed API errors surfaced in UI; remove silent `catch` swallows.

---

## Definition of Done
- [ ] A customer can browse vendors, add to cart, check out, and pay via Paystack (test mode verified).
- [ ] A vendor receives the order, confirms it, and marks it ready (with per-transition authz).
- [ ] A delivery partner sees the order, accepts, picks up, and marks delivered.
- [ ] The customer sees live status updates throughout (real ETA, no demo coords).
- [ ] Delivery fee is charged per zone and rider earnings increment from it.
- [ ] No mock, stub, hardcoded, or TODO data exists in any production code path (RiderEarnings, ChefAnalytics chart, dashboard stats all real).
- [ ] All three apps pass a full happy-path walkthrough without errors.

*(end of PLOKITCH_REMEDIATION_PLAN.md)*
