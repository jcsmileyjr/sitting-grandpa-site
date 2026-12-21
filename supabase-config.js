/* ==========================================================================
   Supabase settings, in ONE place.
   Every page that talks to the database (index.html, review.html, admin.html)
   loads this file and reads window.SG_CONFIG.

   THINGS TO EDIT: change the url and key here and every page follows.

   The publishable key is meant to be visible in the browser. It is safe ONLY because
   Row Level Security (RLS) limits what it can do (see the sql/ folder).
   NEVER put a service_role / secret key in this file.
   ========================================================================== */
window.SG_CONFIG = {
  url: "https://otuocnbejbjjjzkpnffn.supabase.co",
  key: "sb_publishable_sqQuk4E796GLxnSdDYFiYw_K3ltYtAv",
  table: "reviews"
};
