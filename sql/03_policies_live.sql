-- 03_policies_live.sql   PHASE 2: LIVE MODE (admin login required)
--
-- BEFORE YOU RUN THIS:
--  1. In the Supabase dashboard go to Authentication > Users > Add user, and create ONE
--     admin user (Grandpa's email and a strong password).
--  2. Go to Authentication > Sign In / Providers (or Settings) and TURN OFF
--     "Allow new users to sign up". If you skip this, anyone could create an account
--     and would count as "authenticated".
--  3. Replace YOUR-ADMIN-EMAIL below with the admin user's email (all lower case).
--
-- After this, the public can only submit pending reviews and read approved ones.
-- Only the admin can read everything, change status and delete.
-- NOTE: admin.html has NO login form yet (adding one is the last lesson step, not built yet).
-- Until it exists, this file will make admin.html fail with "No rows were changed" messages,
-- because the page would still be talking to the database as an anonymous visitor.

drop policy if exists "demo: anyone can read"   on public.reviews;
drop policy if exists "demo: anyone can submit" on public.reviews;
drop policy if exists "demo: anyone can update" on public.reviews;
drop policy if exists "demo: anyone can delete" on public.reviews;
drop policy if exists "live: public reads approved"  on public.reviews;
drop policy if exists "live: public can submit"      on public.reviews;
drop policy if exists "live: admin reads all"        on public.reviews;
drop policy if exists "live: admin updates"          on public.reviews;
drop policy if exists "live: admin deletes"          on public.reviews;

-- Anonymous visitors: may submit, may read approved rows, nothing else.
revoke all on public.reviews from anon;
grant select on public.reviews to anon;
grant insert (reviewer_name, rating, comment, consent) on public.reviews to anon;

-- Logged-in users: the policies below limit them to the one admin email.
revoke all on public.reviews from authenticated;
grant select, delete on public.reviews to authenticated;
grant insert (reviewer_name, rating, comment, consent) on public.reviews to authenticated;
grant update (status) on public.reviews to authenticated;

create policy "live: public can submit" on public.reviews
  for insert to anon, authenticated
  with check (status = 'pending' and consent = true);

create policy "live: public reads approved" on public.reviews
  for select to anon
  using (status = 'approved');

create policy "live: admin reads all" on public.reviews
  for select to authenticated
  using ((auth.jwt() ->> 'email') = 'YOUR-ADMIN-EMAIL');

create policy "live: admin updates" on public.reviews
  for update to authenticated
  using ((auth.jwt() ->> 'email') = 'YOUR-ADMIN-EMAIL')
  with check (status in ('pending', 'approved', 'rejected'));

create policy "live: admin deletes" on public.reviews
  for delete to authenticated
  using ((auth.jwt() ->> 'email') = 'YOUR-ADMIN-EMAIL');
