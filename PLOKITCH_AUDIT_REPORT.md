# Plokitch Codebase Audit Report
Generated: 2026-06-25

## Executive Summary
The platform is **architecturally sound but financially non-functional**. Core data flows are real: Better Auth sessions, role-guarded routes, vendor/menu CRUD, the order status state machine, and live rider GPS tracking via Supabase Realtime all persist to a real Postgres/Supabase DB through the Fastify API. However, the **single most critical user journey — payment — is entirely mocked**: the customer checkout renders a decorative card form and places an `unpaid` order with **no Paystack integration anywhere in the codebase**. Compounding this, **delivery-zone pricing is never calculated** (the five fixed zones do not exist in code), **rider earnings are 100% hardcoded fake data**, and **no order/SMS/push notifications** are sent. The system can demo a happy path end-to-end *visually*, but no money moves, no delivery fee is charged, and several dashboards display invented numbers.

## Legend
🔴 CRITICAL — broken, blocks core user journey
🟠 HIGH — significant mock or disconnect, major feature non-functional
🟡 MEDIUM — partially wired, degrades experience
🟢 LOW — minor, cosmetic, or non-blocking stub

---

## 1. Customer App

### 1.1 Discovery / Map Browse
- **Status:** 🟢 LOW
- **File(s):** `plokitch-web/src/pages/customer/Discover.tsx`, `src/context/DiscoverContext.tsx`, `src/components/customer/CustomerDiscoveryShell.tsx`
- **Issue:** Real. Fetches `GET /api/vendors` and renders live vendors on a Leaflet map with viewport/category/rating filters.
- **Evidence:** `fetchMarketplace()` → `fetch(\`${API_URL}/api/vendors\`)` in `DiscoverContext.tsx:110`. Default location label `"Gombe, Nigeria"` and map center `[10.2897, 11.1673]` are cosmetic defaults.
- **Impact:** Works. Empty until vendors are seeded with `location.lat/lng` and active menu items.

### 1.2 Restaurants / Dishes Catalog
- **Status:** 🟢 LOW
- **File(s):** `src/pages/customer/Restaurants.tsx`, `src/pages/customer/Dishes.tsx`
- **Issue:** Real fetch of `GET /api/vendors`; dishes flattened from `menuItems`. Cosmetic fallbacks (`rating || "4.9"`, `"Gombe"`, `tag || "Artisan Choice"`).
- **Evidence:** `Restaurants.tsx:34`, `Dishes.tsx:37`. Promo CTA cards ("Tasting Circle") are static marketing.
- **Impact:** Works against live data.

### 1.3 Chef Profile + Add-to-Cart
- **Status:** 🟢 LOW
- **File(s):** `src/pages/customer/ChefProfile.tsx`, `src/context/CartContext.tsx`
- **Issue:** Real: fetches `GET /api/vendors/:idOrSlug`, adds to cart, single-vendor cart enforcement, persists cart to `localStorage`.
- **Evidence:** `fetchKitchenDetail()` `ChefProfile.tsx:48`; cart in `localStorage("plotkitch_cart")` `CartContext.tsx:35-48`. Dead "Heart"/favorite button (no handler); `"Zero Waste"` badge & `"Artisan Pin Location"` are hardcoded text.
- **Impact:** Browsing and cart-building fully functional.

### 1.4 Checkout & Payment
- **Status:** 🔴 CRITICAL
- **File(s):** `src/pages/customer/Checkout.tsx`, `plokitch-api/src/routes/orders.routes.ts`
- **Issue:** **Payment is completely fake.** The card fields (`Card Holder Name`, `Card Number`, `Expiry`, `CVV`) are uncontrolled placeholder `<input>`s that are never read. `handlePlaceOrder` simply `POST`s the order and navigates to tracking. **No Paystack SDK/init/redirect/webhook exists.** No delivery fee is applied (only an in-UI 15% priority surcharge that the backend ignores).
- **Evidence:** Static inputs `Checkout.tsx:234-254`; `handlePlaceOrder` `Checkout.tsx:62` → `POST /api/orders` with no payment ref; button reads `"PAY & CONFIRM"`/`"PAYING..."`. Backend `orders.routes.ts:39-53` inserts with `status:"pending"`, never sets `deliveryFee` or `paymentStatus` (schema default `"unpaid"`, `paymentRef` null). Repo-wide grep for `paystack` → **0 hits**.
- **Impact:** Customer "pays" but no transaction occurs; every order is created free and `unpaid`. This blocks the entire monetized journey.

### 1.5 Delivery-Zone Pricing
- **Status:** 🔴 CRITICAL
- **File(s):** *(none — feature absent)*; schema column `order.deliveryFee` exists but is never written.
- **Issue:** The five fixed delivery prices (₦700/₦800/₦1,000/₦1,200/₦2,000) are **not implemented anywhere** — no zone lookup, no distance calc, no constant table.
- **Evidence:** `order.deliveryFee decimal(...).default("0")` in `schema.ts:201` is never set by any handler. Order total = sum of item prices only (`orders.routes.ts:35-37`).
- **Impact:** Riders are never paid a real delivery fee; customers never charged for delivery; the rider "payout" is later faked as 10% of food cost.

### 1.6 Live Order Tracking
- **Status:** 🟡 MEDIUM
- **File(s):** `src/pages/customer/LiveTrack.tsx`, `src/hooks/useOrderLocation.ts`, `src/hooks/useRealtimeLocation.ts`, `plokitch-api/src/routes/location.routes.ts`
- **Issue:** Genuinely wired — Supabase Realtime broadcast channel `delivery:{orderId}` for rider position + 5s polling of `GET /api/location/order/:id` for status/coords. Caveats: badge `"Arriving in 12 mins"` is hardcoded; rider avatar falls back to DiceBear; backend has a gated `demo-*` mock branch returning **London coordinates**.
- **Evidence:** `useTrackRider` `useRealtimeLocation.ts:17`; `refetchInterval: 5000` `useOrderLocation.ts:43`; `if (orderId.startsWith("demo-"))` returns `{lat:51.5074,...}` `location.routes.ts:21-35`.
- **Impact:** Tracking works for real orders **only if** a rider is assigned and broadcasting and the vendor has lat/lng. ETA is fake; demo branch must not ship.

### 1.7 Customer Profile / History / Favorites
- **Status:** 🟡 MEDIUM
- **File(s):** `src/pages/customer/CustomerProfile.tsx`
- **Issue:** Mostly real (fetches `/api/users/me`, `/api/orders`, `/api/favorites`; saves address/profile/avatar). Bugs/stubs: order-history total reads `order.totalPrice` which **doesn't exist** (schema is `totalAmount`) → renders `₦NaN`; **"Use Current Location" hardcodes** Gombe coords `"10.2897"/"11.1673"` instead of real GPS; "Payment Methods" and "Notification Preferences" buttons are dead (no handler).
- **Evidence:** `Number(order.totalPrice)` `CustomerProfile.tsx:359`; hardcoded coords `CustomerProfile.tsx:459`; dead buttons `:479-491`.
- **Impact:** Address save works; order totals display wrong; saved gelocation is always Gombe center.

---

## 2. Vendor App (Chef)

### 2.1 Routing / Role Resolution
- **Status:** 🟢 LOW
- **File(s):** `src/App.tsx`, `src/components/routing/UnifiedDashboard.tsx`, `src/components/ProtectedRoute.tsx`
- **Issue:** Real. `/chef/*` routes are role-guarded (`requiredRole="chef"`); `UnifiedDashboard` dispatches to real Chef components by `session.user.role`.
- **Evidence:** `App.tsx:62-66`; `DashboardHome` switch `UnifiedDashboard.tsx:42-52`; guard `ProtectedRoute.tsx:29`.
- **Impact:** Works.

### 2.2 Chef Dashboard / Onboarding / Order Queue
- **Status:** 🟡 MEDIUM
- **File(s):** `src/pages/dashboard/chef/ChefDashboard.tsx`, `src/hooks/useChefData.ts`
- **Issue:** Core is real — fetches `/api/vendors/me`, `/api/vendors/:id/menu`, `/api/orders`; GPS onboarding PATCHes vendor; `handleUpdateStatus` advances pending→confirmed→preparing→ready via real `PATCH /api/orders/:id/status`. Hardcoded cosmetics: `"Performance Score 98%"`, `"Elite Kitchen Status"`, decorative map with `"8 mins away"`/`"Search Rider..."`, and "Total Lifetime Orders" reads `myVendor.totalOrders` (only populated on list endpoint, not `/me`).
- **Evidence:** `useChefData.ts:14-65`; `handleUpdateStatus` `ChefDashboard.tsx:117`; hardcoded `98%` `ChefDashboard.tsx:401`, `"8 mins away"` `:425`.
- **Impact:** Order management functional; performance widgets are invented.

### 2.3 Chef Orders Table
- **Status:** 🟢 LOW
- **File(s):** `src/pages/dashboard/chef/ChefOrders.tsx`
- **Issue:** Real list + status transitions via API. Dead buttons: **"EXPORT"** and **"Filter"** have no handlers.
- **Evidence:** `fetchOrders()` `:46`, `updateStatus()` `:70`; Export button `:128` (no `onClick`).
- **Impact:** Works; export/filter are non-functional.

### 2.4 Chef Menu Management
- **Status:** 🟢 LOW
- **File(s):** `src/pages/dashboard/chef/ChefMenu.tsx`, `plokitch-api/src/routes/vendors.routes.ts`, `src/lib/upload.ts`
- **Issue:** Full real CRUD with image upload (POST/PATCH/DELETE menu, availability toggle). Minor: form fields `stock` and vendor `isPriority` are sent but **aren't DB columns** → silently ignored.
- **Evidence:** `handleAddDish`/`handleUpdateDish`/`handleDeleteDish` `ChefMenu.tsx:88-193`; backend menu routes `vendors.routes.ts:282-395`. No `stock`/`isPriority` columns in `schema.ts`.
- **Impact:** Menu management fully functional; stock/priority toggles are no-ops.

### 2.5 Chef Analytics
- **Status:** 🟡 MEDIUM
- **File(s):** `src/pages/dashboard/chef/ChefAnalytics.tsx`
- **Issue:** Partly real (revenue, order count, popular items computed from live orders) but the **revenue chart is `Math.random()`**, and "Customer Return 68%", "Avg Prep Time 18m", and trend deltas ("+12.5%") are hardcoded. "DOWNLOAD PDF" / "Last 30 Days" buttons are dead.
- **Evidence:** `revenueHistory = months.map(... Math.random()*5000)` `ChefAnalytics.tsx:64-67`; hardcoded stats `:80-81`.
- **Impact:** Headline figures real-ish; chart and secondary KPIs are fabricated.

### 2.6 Chef Settings
- **Status:** 🟡 MEDIUM (uncertain — not fully read)
- **File(s):** `src/pages/dashboard/chef/ChefSettings.tsx`
- **Issue:** Matched mock/TODO grep; notification-preference toggles may be UI-only. Flagged for verification.
- **Evidence:** Appears in grep results for `placeholder/TODO`. Not exhaustively read.
- **Impact:** Likely partial; confirm which settings persist.

---

## 3. Delivery Partner App (Rider)

### 3.1 Rider Dashboard (Accept / Pickup / Deliver + GPS)
- **Status:** 🟡 MEDIUM
- **File(s):** `src/pages/dashboard/rider/RiderDashboard.tsx`, `src/hooks/useGeolocation.ts`, `src/hooks/useRealtimeLocation.ts`
- **Issue:** Core flow is **real**: auto-creates rider profile (`POST /api/riders`), polls `GET /api/orders/available` (10s), accepts via `PATCH .../status {picking, riderId}`, advances picking→delivering→completed, and broadcasts live GPS over Supabase Realtime. Hardcoded fakes: **"Earnings Today ₦142.80"**, **"Success Rate 99%"**, **"Time on Road 4.2h"**. Minor: available-order card reads `order.vendor?.name`/`.address` (schema uses `businessName`/`location.address`).
- **Evidence:** `acceptOrder`/`updateStatus` mutations `RiderDashboard.tsx:137-194`; `broadcastPosition` `:203-212`; hardcoded `₦142.80` `:264`, `99%` `:360`, `4.2h` `:367`.
- **Impact:** Delivery operations functional; all dashboard stats are invented.

### 3.2 Active Deliveries / History
- **Status:** 🟠 HIGH
- **File(s):** `src/pages/dashboard/rider/ActiveDeliveries.tsx`
- **Issue:** Active/history fetched from real `/api/orders`, BUT **payout is faked**: `₦${totalAmount * 0.1}` with comment `// Simulated 10% delivery fee`. ETA `"15 mins est."` hardcoded; mini-map uses fixed offset coords; Phone/Message buttons dead.
- **Evidence:** `payout: \`₦${(Number(o.totalAmount) * 0.1)...}\`` `ActiveDeliveries.tsx:59`; hardcoded coords `:148-149`.
- **Impact:** Riders see fabricated earnings; no real delivery-fee basis exists.

### 3.3 Rider Earnings
- **Status:** 🔴 CRITICAL (fully mocked)
- **File(s):** `src/pages/dashboard/rider/RiderEarnings.tsx`
- **Issue:** **100% hardcoded** — no API call at all. `stats` (₦420,500 / ₦310,000 / 85%), `transactions` array (TX-901…TX-898), "Elite Rider Bonus", "Next Auto-Payout Monday April 20". "WITHDRAW FUNDS" button does nothing. Schema's `riderProfile.totalEarnings`/`totalDeliveries` are **never updated** on order completion.
- **Evidence:** `const stats = [...]` `RiderEarnings.tsx:17`, `const transactions = [...]` `:23`; no fetch in file. Order completion `orders.routes.ts:212-221` never increments rider earnings.
- **Impact:** Earnings, payouts, and withdrawals are entirely fictional; there is no payout/wallet system.

### 3.4 Rider Settings
- **Status:** 🟡 MEDIUM (uncertain — not fully read)
- **File(s):** `src/pages/dashboard/rider/RiderSettings.tsx`
- **Issue:** Matched mock/TODO grep; availability/vehicle persistence likely partial (a real `PATCH /api/riders/me` exists). Flagged for verification.
- **Impact:** Confirm which fields persist.

---

## 4. Shared / Backend / API Layer

### 4.1 Auth Middleware & Role Guards
- **Status:** 🟡 MEDIUM
- **File(s):** `plokitch-api/src/middleware/auth.middleware.ts`, `src/lib/auth.ts`
- **Issue:** Real Better Auth session validation + working `requireRole`. **Concern:** an `x-internal-secret` header bypass mints a synthetic `admin` session (`id:"internal-admin"`). Legitimate for server-to-server, but it's an auth-bypass surface gated only on `INTERNAL_API_SECRET` — which is **not in `.env.example`**.
- **Evidence:** `auth.middleware.ts:22-37`; `requireRole` `:55-78`.
- **Impact:** If `INTERNAL_API_SECRET` is unset/empty/leaked, admin access can be forged. Must verify the env value is set and strong.

### 4.2 Order Lifecycle State Machine
- **Status:** 🟢 LOW (logic) / 🟠 HIGH (side-effects missing)
- **File(s):** `plokitch-api/src/routes/orders.routes.ts`, `src/db/schema.ts`
- **Issue:** Status transitions are **real DB updates** with a sound rider "one active delivery" constraint and role-scoped reads. Missing side-effects: no notification on transition, no `deliveryFee`/`paymentStatus` writes, no rider earnings increment on `completed`, no enforcement of legal status order (any role can PATCH to any status).
- **Evidence:** `PATCH /api/orders/:id/status` `:172-229`; enum `schema.ts:25-34`. No validation that e.g. only the owning chef can move pending→ready.
- **Impact:** Lifecycle works mechanically but lacks authorization-per-transition and downstream effects.

### 4.3 Payments / Paystack
- **Status:** 🔴 CRITICAL (absent)
- **File(s):** *(none)*
- **Issue:** No payment route, no webhook handler, no Paystack dependency, no keys. `order.paymentStatus` is hardwired `"unpaid"`.
- **Evidence:** Repo-wide grep `paystack|initializeTransaction|authorization_url` → 0 code hits; no `/api/payments` route registered in `index.ts:136-143`.
- **Impact:** No revenue path exists.

### 4.4 Notifications (Email / SMS / Push)
- **Status:** 🟠 HIGH
- **File(s):** `plokitch-api/src/lib/email.ts`
- **Issue:** Resend is real **but only for partner invites**. No order-status emails, **no SMS, no push** (the toast like "Customer notified" is client-only). If `RESEND_API_KEY` is unset, invites silently `console.log` a mock.
- **Evidence:** `sendInviteEmail` `email.ts:16`; mock branch `:187-195`. No notification call anywhere in `orders.routes.ts`.
- **Impact:** Customers/vendors/riders receive no real-world notifications for order events.

### 4.5 Real-Time Tracking Infra
- **Status:** 🟢 LOW
- **File(s):** `src/hooks/useRealtimeLocation.ts`, `src/lib/supabase.ts`, `src/routes/location.routes.ts`
- **Issue:** Real Supabase Realtime broadcast + DB `currentLocation` sync every 30s + `/api/location/rider/ping`. Gated `demo-*` mock branch returns London coords (must be removed before prod).
- **Evidence:** `useBroadcastLocation` `:61-130`; `location.routes.ts:21`.
- **Impact:** Works; remove demo branch.

### 4.6 Vendor / Rider / Menu / Favorites CRUD
- **Status:** 🟢 LOW
- **File(s):** `plokitch-api/src/routes/{vendors,riders,users,favorites}.routes.ts`
- **Issue:** Real Drizzle queries with ownership checks. `GET /api/vendors` aggregates `totalOrders` live.
- **Evidence:** `vendors.routes.ts:12-396`, `riders.routes.ts:10-108`.
- **Impact:** Solid data layer.

### 4.7 Admin Dashboard (`plokitch-dashboard`, Next.js)
- **Status:** 🟡 MEDIUM
- **File(s):** `src/lib/api/*.ts`, `src/lib/ai/analytics-engine.ts`, `src/middleware.ts`, `src/app/todos/page.tsx`
- **Issue:** Most modules (`orders`, `vendors`, `riders`, etc.) query Supabase **directly** (a second data path that bypasses the Fastify API — architectural inconsistency vs. `plokitch-web`). `orders.getStats` fabricates `avgPrepTime` as "30% of lifecycle". `analytics-engine.ts` / `RiskDetectionFeed` / "AI Insights" likely contain heuristic/fabricated predictions (flagged, not fully read). Route guard checks only cookie *presence* in middleware; role check deferred to layout API call. Leftover `todos` scaffold present.
- **Evidence:** `ordersApi` Supabase calls `orders.ts:8-130`; cookie-only `middleware.ts:22-30`; `api/index.ts` + `todos.ts` matched mock grep.
- **Impact:** Admin reads largely real; some KPIs are proxies; verify AI/analytics modules and the dual data-path strategy.

### 4.8 Environment & Secrets
- **Status:** 🔴 CRITICAL (gap)
- **File(s):** `plokitch-api/.env.example`, `plokitch-web/.env`
- **Issue:** `.env.example` documents only Better Auth, Supabase, DB, CORS. **Missing entirely:** `PAYSTACK_SECRET_KEY`/`PAYSTACK_PUBLIC_KEY`, `RESEND_API_KEY`, `EMAIL_FROM`, `INTERNAL_API_SECRET`. The committed `plokitch-web/.env` exposes a live Supabase URL + anon key (publishable, lower risk, but should be reviewed). No `.env.example` for `plokitch-web`/`plokitch-dashboard`.
- **Evidence:** `.env.example:1-28` (no Paystack/Resend/internal-secret); `plokitch-web/.env:1-4`.
- **Impact:** Critical integration secrets are undocumented; onboarding/deploys will silently fall back to mock/insecure modes.

---

## 5. Priority Fix Matrix

| Priority | App | Component / Module | Issue Summary | Effort |
|----------|-----|--------------------|---------------|--------|
| P0 🔴 | Customer | Checkout + Paystack | No payment integration; fake card form; orders created `unpaid` | XL |
| P0 🔴 | Shared | Delivery-zone pricing | 5 fixed zone fees not implemented; `deliveryFee` never written | M |
| P0 🔴 | Shared | Env/secrets (Paystack/Resend/internal) | Keys undocumented in `.env.example`; integrations fall back to mock | S |
| P0 🔴 | Delivery | RiderEarnings | 100% hardcoded; no earnings/payout/withdrawal system | L |
| P1 🟠 | Shared | Order side-effects | No notifications, no rider-earning increment, no per-transition authz | L |
| P1 🟠 | Shared | Notifications (email/SMS/push) | Only invite email wired; no order events | L |
| P1 🟠 | Delivery | ActiveDeliveries payout | Faked 10% payout; depends on real delivery fee | S |
| P1 🟠 | Shared | Auth internal-secret bypass | Verify `INTERNAL_API_SECRET` set/strong; document it | S |
| P2 🟡 | Customer | LiveTrack demo branch + fake ETA | Remove `demo-*` London mock; compute real ETA | S |
| P2 🟡 | Customer | Profile bugs | `totalPrice`→`totalAmount`; hardcoded GPS; dead buttons | S |
| P2 🟡 | Vendor | ChefAnalytics | `Math.random()` chart + hardcoded KPIs | M |
| P2 🟡 | Delivery | RiderDashboard stats | Hardcoded earnings/success/time widgets | S |
| P3 🟢 | Vendor | ChefOrders / ChefMenu | Dead Export/Filter; ignored `stock`/`isPriority` | S |
| P3 🟢 | Shared | `seed_mock_invite.ts` | Dev-only seed (not imported); keep out of prod path | S |

*(end of PLOKITCH_AUDIT_REPORT.md)*
