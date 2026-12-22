SITTING GRANDPA WEBSITE — THINGS YOU NEED TO PROVIDE / EDIT
1. Real hero photo (optional): save as assets/hero.jpg (landscape ~1200x960) and change the img src in index.html. Today it is an illustration.
2. Your web address: replace YOUR-DOMAIN in index.html (og:url, og:image, twitter:image). Optionally set siteUrl in script.js.
3. Phone, email, jokes, contact note: edit the CONFIG block at the top of script.js.
4. Replace every DRAFT block (About, Services, Trust & Safety) with real text, then delete the DRAFT tag.
5. Confirm the three trust badges are all true before publishing.
Preview locally: open index.html, or run "python3 -m http.server" in this folder.
Credits: QR library qrcode-generator (MIT, Kazuhiko Arase); icons Lucide (ISC).

----------------------------------------------------------------------
REVIEWS (CRUD DEMO)  -  review.html, admin.html, Trust & Safety section
----------------------------------------------------------------------
Pages and files
  review.html + review.js     CREATE  a parent submits a review (saved as "pending")
  index.html + reviews-trust.js  READ  Trust & Safety shows every APPROVED review; the original quote stays as a fallback
  admin.html + admin.js       READ / UPDATE / DELETE  list, filter, Approve, Reject, Delete (Interests tab is a placeholder)
  supabase-config.js          the Supabase URL and publishable key, in ONE place (never put a secret/service_role key here)
  sql/                        run these in the Supabase SQL Editor, in order

Set up (Phase 1, demo mode, no login)
  1. Run sql/01_schema.sql         creates the reviews table
  2. Run sql/02_policies_demo.sql  opens demo rules (anyone can read, change status, delete reviews)
  3. Run sql/04_seed_existing_quote.sql   puts the existing parent quote in as the first approved review (run once)
  4. Optional, for class: sql/05_seed_sample_for_class.sql   adds clearly labeled SAMPLE reviews to practice on
  5. Open admin.html, approve a sample, then look at the Trust & Safety section on index.html.
  Phase 1 is only safe with sample data. In demo mode anyone with the page can change or delete reviews.
  It only affects the reviews table. Other tables (like clients) have their own rules.

Before using real parents' reviews on a public site (Phase 2)
  - In Supabase: create ONE admin user (Authentication > Users) and turn OFF "Allow new users to sign up".
  - Edit YOUR-ADMIN-EMAIL in sql/03_policies_live.sql, then run it (it replaces the demo rules).
  - Delete the sample rows:  delete from public.reviews where reviewer_name like 'SAMPLE%';
  - NOT BUILT YET: a login form for admin.html. Until it is added, the admin page cannot change anything under the live rules.

Lesson order
  1 Create (review.html)  2 Read (Trust section)  3 Read with filters (admin list)  4 Update (Approve / Reject)  5 Delete  6 Tighten the rules and add the login

Notes
  - Reject keeps the row (a "soft" delete). Delete removes it for good (a "hard" delete).
  - Everything a parent types is shown with textContent, so typed HTML is displayed as plain text and never runs.
  - The honeypot field on the review form is a simple spam trap. There is no rate limit; add one in the database if spam appears.

----------------------------------------------------------------------
SERVICES PAGE  -  services.html
----------------------------------------------------------------------
  - Cards only (no tables), first-person voice, all text marked DRAFT until you edit it.
  - No prices on purpose: the page says "call or text for a quote". Add rates later if you want them public.
  - Splash pad and Doctor visits are "Coming soon" cards. To make one live, remove its "soon" span and the info-card--soon class, and rewrite its text.
  - Only the safety promises you confirmed are listed (arm's reach near water, child car seat, receipts). Do not add an insurance claim until it is confirmed.
  - The "Services" link in every header and footer now points to services.html. The home page keeps a short Services section with a "See all services" button.
