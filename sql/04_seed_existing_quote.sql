-- 04_seed_existing_quote.sql
-- Puts the parent's quote that was already on the Trust & Safety section into the table
-- as the first APPROVED review (rating 5, matching the five stars it showed before).
-- This is a real quote from your site, so only run it once.
-- Note: the insert here runs in the SQL Editor, which is allowed to set status directly.

insert into public.reviews (reviewer_name, rating, comment, consent, status)
values (
  'A parent',
  5,
  'Grandpa Smiley is the ''Real OG''. No matter how active my son was, Grandpa Smiley was right there with him. Cycling, running, sports, and play on the playground. All day, nothing but net.',
  true,
  'approved'
);
