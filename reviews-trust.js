/* ==========================================================================
   reviews-trust.js  -  the READ that shows approved reviews on the home page

   What it does:
     1. Asks Supabase for reviews whose status is "approved" (newest first)
     2. If it gets some, it replaces the fallback quote with them
     3. If the database is empty, slow or broken, the fallback quote stays, so the page never looks empty

   The reviews list on the page is   <div id="reviews-list">.
   Note: this page's own inline script already uses the names db, createClient and supabase,
   so this file keeps its names inside a function to avoid a clash.
   ========================================================================== */
(function () {
  "use strict";

  var cfg  = window.SG_CONFIG;
  var wrap = document.getElementById("reviews-list");
  if (!wrap || !cfg || !window.supabase) return;     // nothing to do (the fallback stays)

  var SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;      // textContent, never innerHTML: safe from injected HTML
    return node;
  }

  function stars(rating) {
    var row = el("div", "stars");
    row.setAttribute("aria-hidden", "true");
    for (var i = 1; i <= 5; i++) {
      var svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("class", "icon" + (i <= rating ? "" : " icon--off"));
      var use = document.createElementNS(SVG_NS, "use");
      use.setAttribute("href", "#i-star");
      svg.appendChild(use);
      row.appendChild(svg);
    }
    return row;
  }

  function card(review) {
    var fig = el("figure", "testimonial");
    fig.appendChild(stars(review.rating));
    fig.appendChild(el("p", "visually-hidden", "Rated " + review.rating + " out of 5 stars."));
    var quote = el("blockquote");
    quote.appendChild(el("p", null, review.comment));
    fig.appendChild(quote);
    fig.appendChild(el("figcaption", null, review.reviewer_name));
    return fig;
  }

  // READ: only rows the admin has approved. (In phase 2 the database itself also enforces this.)
  async function showApproved() {
    try {
      var client = window.supabase.createClient(cfg.url, cfg.key);
      var result = await client.from(cfg.table)
        .select("reviewer_name, rating, comment, created_at")
        .eq("status", "approved")
        .order("created_at", { ascending: false });

      if (result.error) throw result.error;
      if (!result.data || result.data.length === 0) return;     // keep the fallback quote

      wrap.textContent = "";                                    // remove the fallback
      result.data.forEach(function (r) { wrap.appendChild(card(r)); });
    } catch (err) {
      console.error("Could not load reviews, keeping the fallback quote:", err);
    }
  }

  showApproved();
})();
