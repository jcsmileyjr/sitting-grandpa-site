/* ==========================================================================
   review.js  -  the "C" in CRUD: CREATE a review

   What this file does, in order:
     1. Connects to Supabase using the settings in supabase-config.js
     2. Checks what the parent typed (validation) before sending anything
     3. INSERTS one row into the reviews table (it always starts as "pending")
     4. Tells the parent what happened

   Everything is wrapped in a function so its variable names cannot clash with other scripts.
   ========================================================================== */
(function () {
  "use strict";

  var cfg  = window.SG_CONFIG;
  var form = document.getElementById("review-form");
  if (!form) return;

  // 1. Connect. (window.supabase comes from the CDN script tag on the page.)
  var client = (window.supabase && cfg)
    ? window.supabase.createClient(cfg.url, cfg.key)
    : null;

  var nameInput    = document.getElementById("rv-name");
  var commentInput = document.getElementById("rv-comment");
  var consentInput = document.getElementById("rv-consent");
  var counter      = document.getElementById("rv-count");
  var statusEl     = document.getElementById("rv-status");
  var submitBtn    = document.getElementById("rv-submit");
  var starLabels   = Array.prototype.slice.call(document.querySelectorAll(".rating__label"));
  var starInputs   = Array.prototype.slice.call(document.querySelectorAll(".rating__input"));

  /* ---------- Small helpers ---------- */
  function getRating() {
    var picked = starInputs.filter(function (i) { return i.checked; })[0];
    return picked ? Number(picked.value) : 0;
  }

  function paintStars() {
    var r = getRating();
    starLabels.forEach(function (label, i) {
      label.classList.toggle("is-on", i < r);
    });
  }

  function setError(id, input, message) {
    var el = document.getElementById(id);
    el.textContent = message || "";
    el.hidden = !message;
    if (input) {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    }
  }

  function clearErrors() {
    setError("rv-name-err", nameInput, "");
    setError("rv-rating-err", null, "");
    setError("rv-comment-err", commentInput, "");
    setError("rv-consent-err", consentInput, "");
  }

  function showStatus(message, kind) {
    statusEl.textContent = message;
    statusEl.className = "form-status" + (kind ? " form-status--" + kind : "");
  }

  /* ---------- 2. Validate: the same rules the database enforces, so parents get friendly messages ---------- */
  function validate() {
    var problems = [];
    var name    = nameInput.value.trim();
    var comment = commentInput.value.trim();

    if (name.length < 1 || name.length > 40) {
      problems.push({ id: "rv-name-err", input: nameInput, focus: nameInput,
        message: "Please tell us your first name (up to 40 characters)." });
    }
    if (getRating() === 0) {
      problems.push({ id: "rv-rating-err", input: null, focus: starInputs[0],
        message: "Please choose a rating from 1 to 5 stars." });
    }
    if (comment.length < 10 || comment.length > 500) {
      problems.push({ id: "rv-comment-err", input: commentInput, focus: commentInput,
        message: "Please write between 10 and 500 characters." });
    }
    if (!consentInput.checked) {
      problems.push({ id: "rv-consent-err", input: consentInput, focus: consentInput,
        message: "Please tick the box so Grandpa knows he may show your review." });
    }
    return problems;
  }

  /* ---------- 3. CREATE: one INSERT into the reviews table ---------- */
  async function createReview(values) {
    // We do not send "status". The database sets it to "pending" for us,
    // and the rules (RLS) would refuse anything else.
    var result = await client.from(cfg.table).insert({
      reviewer_name: values.reviewer_name,
      rating:        values.rating,
      comment:       values.comment,
      consent:       values.consent
    });
    return result.error;   // null when it worked
  }

  /* ---------- Wire it up ---------- */
  starInputs.forEach(function (i) { i.addEventListener("change", paintStars); });

  commentInput.addEventListener("input", function () {
    counter.textContent = String(commentInput.value.length);
  });

  document.querySelectorAll(".field__error").forEach(function (el) { el.hidden = true; });

  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    clearErrors();
    showStatus("", "");

    var problems = validate();
    if (problems.length) {
      problems.forEach(function (p) { setError(p.id, p.input, p.message); });
      showStatus("Please fix the " + (problems.length === 1 ? "item" : "items") + " marked above.", "error");
      problems[0].focus.focus();
      return;
    }

    // Spam trap: a person never fills this hidden box. Pretend it worked, save nothing.
    if (form.elements.website && form.elements.website.value.trim() !== "") {
      showStatus("Thank you! Your review was sent.", "ok");
      form.reset();
      paintStars();
      return;
    }

    submitBtn.disabled = true;           // stop double clicks
    showStatus("Sending...", "");

    try {
      if (!client) throw new Error("Supabase is not available on this page.");
      var error = await createReview({
        reviewer_name: nameInput.value.trim(),
        rating:        getRating(),
        comment:       commentInput.value.trim(),
        consent:       consentInput.checked
      });
      if (error) throw error;

      form.reset();
      paintStars();
      counter.textContent = "0";
      showStatus("Thank you! Your review was sent. It will appear on the site once Grandpa has read and approved it.", "ok");
      statusEl.focus();
    } catch (err) {
      console.error("Could not save the review:", err);
      showStatus("Sorry, your review could not be sent. Please try again in a moment, or call or text Grandpa.", "error");
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
