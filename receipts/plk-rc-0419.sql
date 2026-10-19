-- PLK-RC-0419 — reconciliation record for receipt PLK-RC-0419 / order PLK-88215
-- Applied to the Plokitch-api Supabase database on 19 Oct 2026.
-- Money: 50 x Jollof Rice with Egg @ NGN 860 = NGN 43,000, settled directly to the kitchen account.
--
-- Order id        : 569743e9-5dfa-4dc1-b902-b673e62e5828
-- Vendor id       : 03535ee2-4582-432a-949e-081101d9b865  (Hajo's Kitchen)
-- Vendor user id  : 23bb0dff-1c8c-475c-a2e8-1cb105e66bab  (Hajara Adamu)
-- Menu item id    : 42f0a077-1930-419d-ad3a-f71e0187de85  (Jollof Rice with Egg, 860.00)
-- Buyer user id   : 9cadbbc2-1185-42db-a091-9daeecba9a43  (Muhammad Adamu Aliyu)
--
-- No wallet/ledger entry was created: the buyer paid the kitchen directly, so no
-- Plokitch wallet movement is owed. payment_ref carries the receipt number.

begin;

insert into "user" (id, name, email, email_verified, created_at, updated_at, role, is_active)
values (
  '23bb0dff-1c8c-475c-a2e8-1cb105e66bab',
  'Hajara Adamu',
  'hajos.kitchen+plk88215@plokitch.app',
  false,
  '2026-10-16 15:37:00',
  '2026-10-16 15:37:00',
  'chef',
  true
);

insert into vendor
  (id, user_id, business_name, slug, description, cuisine_type, specialty, tag, location,
   is_active, is_verified, delivery_time, min_order, commission_rate, created_at, updated_at)
values (
  '03535ee2-4582-432a-949e-081101d9b865',
  '23bb0dff-1c8c-475c-a2e8-1cb105e66bab',
  'Hajo''s Kitchen',
  'hajos-kitchen',
  'Home kitchen in Gombe cooking jollof rice and takeaway plates in bulk for offices, events and family orders.',
  'Nigerian',
  'Jollof rice & takeaway plates',
  'Home Kitchen',
  '{"address": "Gombe", "city": "Gombe", "state": "Gombe"}'::jsonb,
  true,
  false,
  'Pickup',
  0,
  10.00,
  '2026-10-16 15:37:00',
  '2026-10-16 15:37:00'
);

insert into menu_item (id, vendor_id, name, description, price, category, is_available)
values (
  '42f0a077-1930-419d-ad3a-f71e0187de85',
  '03535ee2-4582-432a-949e-081101d9b865',
  'Jollof Rice with Egg',
  'Smoky jollof rice with a boiled egg, packed for takeaway.',
  '860.00',
  'mains',
  true
);

insert into "user" (id, name, email, email_verified, created_at, updated_at, role, is_active)
values (
  '9cadbbc2-1185-42db-a091-9daeecba9a43',
  'Muhammad Adamu Aliyu',
  'muhammad.aliyu+plk88215@plokitch.app',
  false,
  '2026-10-16 15:37:00',
  '2026-10-16 15:37:00',
  'customer',
  true
);

insert into "order"
  (id, customer_id, vendor_id, items, total_amount, delivery_fee, status, payment_status,
   payment_ref, notes, created_at, updated_at)
values (
  '569743e9-5dfa-4dc1-b902-b673e62e5828',
  '9cadbbc2-1185-42db-a091-9daeecba9a43',
  '03535ee2-4582-432a-949e-081101d9b865',
  '[{"menuItemId": "42f0a077-1930-419d-ad3a-f71e0187de85", "name": "Jollof Rice with Egg", "price": 860, "quantity": 50}]'::jsonb,
  43000.00,
  0,
  'completed',
  'paid',
  'PLK-RC-0419',
  'Concierge order PLK-88215 · 50 × Jollof Rice with Egg · pickup at kitchen · settled directly to the kitchen account (Hajara Adamu, 806 ••• 9953) on 16 Oct 2026, 4:37 PM WAT.',
  '2026-10-16 15:37:00',
  '2026-10-16 15:37:00'
);

commit;

-- Verification
-- select o.id, o.payment_ref, o.total_amount, o.status, o.payment_status,
--        u.name as buyer, v.business_name as kitchen
-- from "order" o
-- join "user" u on u.id = o.customer_id
-- join vendor v on v.id = o.vendor_id
-- where o.payment_ref = 'PLK-RC-0419';

-- Rollback
-- begin;
-- delete from "order" where id = '569743e9-5dfa-4dc1-b902-b673e62e5828';
-- delete from menu_item where id = '42f0a077-1930-419d-ad3a-f71e0187de85';
-- delete from vendor where id = '03535ee2-4582-432a-949e-081101d9b865';
-- delete from "user" where id in ('23bb0dff-1c8c-475c-a2e8-1cb105e66bab', '9cadbbc2-1185-42db-a091-9daeecba9a43');
-- commit;
