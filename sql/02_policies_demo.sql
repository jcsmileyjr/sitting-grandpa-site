-- 02_policies_demo.sql   PHASE 1: DEMO MODE (no login)
--
-- WARNING: in this phase ANYONE who has your publishable key can read every review,
-- change any review's status and delete any review. The key is visible in the page source.
-- Use it for class with sample data only. Do not use it for a public site with real
-- parents' reviews. When you are ready to go live, run 03_policies_live.sql instead.
--
-- RLS policies work per table, so these open rules do NOT affect other tables (like clients).

-- Start clean so this file can be re-run.
drop policy if exists "demo: anyone can read"   on public.reviews;
drop policy if exists "demo: anyone can submit" on public.reviews;
drop policy if exists "demo: anyone can update" on public.reviews;
drop policy if exists "demo: anyone can delete" on public.reviews;
drop policy if exists "live: public reads approved"  on public.reviews;
drop policy if exists "live: public can submit"      on public.reviews;
drop policy if exists "live: admin reads all"        on public.reviews;
drop policy if exists "live: admin updates"          on public.reviews;
drop policy if exists "live: admin deletes"          on public.reviews;

-- Column-level permissions (grants) decide WHICH COLUMNS a role may touch.
-- Policies (below) decide WHICH ROWS.
revoke insert, update on public.reviews from anon, authenticated;
grant select, delete on public.reviews to anon, authenticated;
grant insert (reviewer_name, rating, comment, consent) on public.reviews to anon, authenticated;
grant update (status) on public.reviews to anon, authenticated;

-- CREATE: anyone may submit; the row always starts as 'pending'.
create policy "demo: anyone can submit" on public.reviews
  for insert to anon, authenticated
  with check (status = 'pending' and consent = true);

-- READ: anyone may read every row (the Trust section filters to 'approved' in its query).
create policy "demo: anyone can read" on public.reviews
  for select to anon, authenticated
  using (true);

-- UPDATE: anyone may change a row; the grant above limits the change to the status column.
create policy "demo: anyone can update" on public.reviews
  for update to anon, authenticated
  using (true)
  with check (status in ('pending', 'approved', 'rejected'));

-- DELETE: anyone may delete a row.
create policy "demo: anyone can delete" on public.reviews
  for delete to anon, authenticated
  using (true);
