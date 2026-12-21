-- 05_seed_sample_for_class.sql   SAMPLE DATA FOR CLASS ONLY
-- These are made-up reviews so students have rows to approve, reject and delete.
-- Every name starts with "SAMPLE" and every comment starts with "[Sample]" so they can
-- never be mistaken for real parents. They start as pending or rejected, so none appear on
-- the Trust & Safety section until a student approves one in admin.html.
--
-- BEFORE YOU GO LIVE, remove them:   delete from public.reviews where reviewer_name like 'SAMPLE%';

insert into public.reviews (reviewer_name, rating, comment, consent, status) values
  ('SAMPLE Parent A', 5, '[Sample] This is a made-up review so students can practice approving it.', true, 'pending'),
  ('SAMPLE Parent B', 4, '[Sample] Another practice review. Try rejecting this one, then approving it again.', true, 'pending'),
  ('SAMPLE Parent C', 5, '[Sample] A third practice review to delete during the Delete lesson.', true, 'pending'),
  ('SAMPLE Parent D', 3, '[Sample] A practice review that starts out rejected, to show soft status changes.', true, 'rejected');
