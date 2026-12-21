/* ==========================================================================
   admin.js  -  Read, Update and Delete for reviews

   The four CRUD operations on this project:
     CREATE  review.js    a parent submits the form             -> insert
     READ    admin.js     the list below, and the Trust section -> select
     UPDATE  admin.js     Approve / Reject                       -> update
     DELETE  admin.js     remove a review for good               -> delete

   Each database call lives in its own small function (loadReviews, setStatus, deleteReview)
   so you can find it fast. Everything else is just drawing the page.

   DEMO MODE: there is no login yet. See the README and sql/03_policies_live.sql for the
   steps that make this page safe for a live site.
   ========================================================================== */
(function () {
  "use strict";

  var cfg = window.SG_CONFIG;
  var listEl = document.getElementById("review-list");
  if (!listEl) return;

  var client = (window.supabase && cfg)
    ? window.supabase.createClient(cfg.url, cfg.key)
    : null;

  var statusEl = document.getElementById("admin-status");
  var reviews  = [];            // every review we have loaded
  var filter   = "pending";     // which status the list is showing

  var STATUS_LABEL = { pending: "Pending", approved: "Approved", rejected: "Rejected" };

  /* ====================================================================
     READ  -  ask the database for every review, newest first
     ==================================================================== */
  async function loadReviews() {
    // Tip for class: to ask the database to filter, add  .eq("status", "approved")  before await resolves.
    var result = await client.from(cfg.table)
      .select("*")
      .order("created_at", { ascending: false });
    if (result.error) throw result.error;
    return result.data || [];
  }

  /* ====================================================================
     UPDATE  -  change one review's status (pending, approved or rejected)
     ==================================================================== */
  async function setStatus(id, status) {
    var result = await client.from(cfg.table)
      .update({ status: status })
      .eq("id", id)
      .select();                 // ask for the changed row back, so we can check it worked
    if (result.error) throw result.error;
    // If the database rules block the change it does NOT raise an error; it just changes 0 rows.
    if (!result.data || result.data.length === 0) {
      throw new Error("No rows were changed. The database rules may be blocking this action.");
    }
    return result.data[0];
  }

  /* ====================================================================
     DELETE  -  remove one review for good (a "hard" delete)
     Compare with Reject, which only changes the status and keeps the row (a "soft" delete).
     ==================================================================== */
  async function deleteReview(id) {
    var result = await client.from(cfg.table)
      .delete()
      .eq("id", id)
      .select();
    if (result.error) throw result.error;
    if (!result.data || result.data.length === 0) {
      throw new Error("No rows were deleted. The database rules may be blocking this action.");
    }
  }

  /* ====================================================================
     Drawing the page (nothing below talks to the database)
     ==================================================================== */
  var SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;      // textContent, never innerHTML: safe from injected HTML
    return node;
  }

  function starRow(rating) {
    var wrap = el("span", "stars");
    for (var i = 1; i <= 5; i++) {
      var svg = document.createElementNS(SVG_NS, "svg");
      svg.setAttribute("class", "icon" + (i <= rating ? "" : " icon--off"));
      svg.setAttribute("aria-hidden", "true");
      var use = document.createElementNS(SVG_NS, "use");
      use.setAttribute("href", "#i-star");
      svg.appendChild(use);
      wrap.appendChild(svg);
    }
    wrap.appendChild(el("span", "visually-hidden", rating + " out of 5 stars"));
    return wrap;
  }

  function formatDate(iso) {
    var d = new Date(iso);
    if (isNaN(d)) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  function button(label, className, onClick) {
    var b = el("button", "btn btn--small " + (className || ""), label);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  function say(message, kind) {
    statusEl.textContent = message;
    statusEl.className = "form-status" + (kind ? " form-status--" + kind : "");
  }

  function sayAndFocus(message, kind) {
    say(message, kind);
    statusEl.focus();            // keeps keyboard users in place after a card disappears
  }

  function renderCounts() {
    var counts = { pending: 0, approved: 0, rejected: 0, all: reviews.length };
    reviews.forEach(function (r) { if (counts[r.status] != null) counts[r.status]++; });
    Object.keys(counts).forEach(function (key) {
      var n = document.querySelector('[data-count="' + key + '"]');
      if (n) n.textContent = String(counts[key]);
    });
  }

  function renderActions(card, review) {
    var actions = card.querySelector(".review-card__actions");
    actions.textContent = "";

    if (review.status !== "approved") {
      actions.appendChild(button("Approve", "btn--approve", function () { changeStatus(review, "approved"); }));
    }
    if (review.status !== "rejected") {
      actions.appendChild(button("Reject", "", function () { changeStatus(review, "rejected"); }));
    }
    actions.appendChild(button("Delete", "btn--danger", function () { askDelete(card, review); }));
  }

  // Two-step delete: first click asks, second click does it. No pop-up dialogs needed.
  function askDelete(card, review) {
    var actions = card.querySelector(".review-card__actions");
    actions.textContent = "";
    actions.appendChild(el("span", "review-card__ask", "Delete this review for good?"));
    var yes = button("Yes, delete", "btn--confirm", function () { removeReview(review); });
    actions.appendChild(yes);
    actions.appendChild(button("Cancel", "", function () { renderActions(card, review); }));
    yes.focus();
  }

  function buildCard(review) {
    var card = el("li", "review-card");

    var head = el("div", "review-card__head");
    var who  = el("div", "review-card__who");
    who.appendChild(el("h3", "review-card__name", review.reviewer_name));
    who.appendChild(starRow(review.rating));
    head.appendChild(who);
    head.appendChild(el("span", "status-chip status-chip--" + review.status, STATUS_LABEL[review.status] || review.status));
    card.appendChild(head);

    card.appendChild(el("p", "review-card__meta", "Sent " + formatDate(review.created_at)));
    card.appendChild(el("p", "review-card__text", review.comment));
    card.appendChild(el("div", "review-card__actions"));
    renderActions(card, review);
    return card;
  }

  function render() {
    renderCounts();
    listEl.textContent = "";
    var shown = reviews.filter(function (r) { return filter === "all" || r.status === filter; });
    shown.forEach(function (r) { listEl.appendChild(buildCard(r)); });

    if (!reviews.length) say("There are no reviews yet.");
    else if (!shown.length) say("No " + (filter === "all" ? "" : filter + " ") + "reviews right now.");
    else say("Showing " + shown.length + " " + (filter === "all" ? "" : filter + " ") + (shown.length === 1 ? "review." : "reviews."));
  }

  /* ---------- Actions that call the database, then redraw ---------- */
  async function refresh() {
    say("Loading reviews...");
    try {
      if (!client) throw new Error("Supabase is not available on this page.");
      reviews = await loadReviews();
      render();
    } catch (err) {
      console.error("Could not load reviews:", err);
      reviews = [];
      renderCounts();
      listEl.textContent = "";
      say("The reviews could not be loaded. Check supabase-config.js and that the reviews table exists.", "error");
    }
  }

  async function changeStatus(review, status) {
    try {
      var updated = await setStatus(review.id, status);
      reviews = reviews.map(function (r) { return r.id === updated.id ? updated : r; });
      render();
      sayAndFocus(updated.reviewer_name + "'s review is now " + status + ".", "ok");
    } catch (err) {
      console.error("Could not change the status:", err);
      sayAndFocus("The change could not be saved. " + err.message, "error");
    }
  }

  async function removeReview(review) {
    try {
      await deleteReview(review.id);
      reviews = reviews.filter(function (r) { return r.id !== review.id; });
      render();
      sayAndFocus("Review deleted.", "ok");
    } catch (err) {
      console.error("Could not delete the review:", err);
      sayAndFocus("The review could not be deleted. " + err.message, "error");
    }
  }

  /* ---------- Filter buttons and refresh ---------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (btn) {
    btn.addEventListener("click", function () {
      filter = btn.getAttribute("data-filter");
      Array.prototype.forEach.call(document.querySelectorAll("[data-filter]"), function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      render();
    });
  });
  document.getElementById("admin-refresh").addEventListener("click", refresh);

  /* ---------- Tabs (Reviews / Interests), with arrow-key support ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function selectTab(tab, moveFocus) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on ? "true" : "false");
      t.tabIndex = on ? 0 : -1;
      var panel = document.getElementById(t.getAttribute("aria-controls"));
      if (panel) panel.hidden = !on;
    });
    if (moveFocus) tab.focus();
  }
  tabs.forEach(function (tab, i) {
    tab.addEventListener("click", function () { selectTab(tab, false); });
    tab.addEventListener("keydown", function (e) {
      var next = null;
      if (e.key === "ArrowRight") next = tabs[(i + 1) % tabs.length];
      if (e.key === "ArrowLeft")  next = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === "Home")       next = tabs[0];
      if (e.key === "End")        next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); selectTab(next, true); }
    });
  });

  refresh();
})();
