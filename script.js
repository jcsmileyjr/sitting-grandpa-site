/* ==========================================================================
   Sitting Grandpa — website behaviours
   Contents: 1. CONFIG (edit this)  2. Contact links  3. Save Contact (.vcf)
             4. Confetti  5. Share  6. Dad jokes  7. QR code
             8. Phone menu  9. Highlight the current section in the menu
   Every feature only runs if its piece of the page exists, so this file is safe
   to reuse on a second page later.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. CONFIG — THINGS TO EDIT
   Change your details here ONCE; the page and the saved contact both use them.
   -------------------------------------------------------------------------- */
const CONFIG = {
  // What the phone saves the contact as (the brief asks for "JC Smiley")
  firstName: "JC",
  lastName: "Smiley",
  organisation: "Sitting Grandpa",
  note: "Babysitter · Grandpa Smiley, Sitting Grandpa",

  phone: "901-111-2222",                 // US number, any format
  email: "jcsmiley123@gmail.com",

  // Used by the Share button
  shareTitle: "Sitting Grandpa",
  shareText: "We treat your kids like Family",

  // Leave empty to use the page's own web address for the QR code and Share.
  // Or set it, e.g. "https://sittinggrandpa.com/", once you have your domain.
  siteUrl: "",

  // Dad jokes (they rotate in this order). Add, remove or edit lines freely.
  jokes: [
    "Why did the cookie go to the doctor? Because it felt crummy!",
    "What do you call a bear with no teeth? A gummy bear!",
    "Why can't a bicycle stand up by itself? It's two-tired!",
    "What do you call cheese that isn't yours? Nacho cheese!",
    "How does the ocean say hello? It waves!"
  ],
  jokeSeconds: 15,

  saveMessage: "Contact downloaded — a little more family in your phone.",
  linkCopiedMessage: "Link copied",

  confettiColors: ["#F4B942", "#F0745F", "#A9CDB4"]   // yellow, coral, sage
};

(function () {
  "use strict";

  const $  = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const prefersReducedMotion = () => motionQuery.matches;

  // Phone in the formats we need
  const digits = CONFIG.phone.replace(/\D/g, "");
  const e164 = "+" + (digits.length === 10 ? "1" + digits : digits);
  const pageUrl = () => CONFIG.siteUrl || window.location.href.split("#")[0].split("?")[0];

  /* ------------------------------------------------------------------------
     Small message at the bottom of the screen (also read out by screen readers)
     ------------------------------------------------------------------------ */
  const toastEl = $("#toast");
  let toastTimer;
  function showToast(message, ms) {
    if (!toastEl) return;
    clearTimeout(toastTimer);
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), ms || 5000);
  }

  /* ------------------------------------------------------------------------
     2. Contact links: fill phone and email everywhere from CONFIG
     ------------------------------------------------------------------------ */
  $$('[data-fill="tel"]').forEach(a => { a.href = "tel:" + e164; });
  $$('[data-fill="sms"]').forEach(a => { a.href = "sms:" + e164; });
  $$('[data-fill="mailto"]').forEach(a => { a.href = "mailto:" + CONFIG.email; });
  $$('[data-fill="phone-text"]').forEach(el => { el.textContent = CONFIG.phone; });
  $$('[data-fill="email-text"]').forEach(el => { el.textContent = CONFIG.email; });

  /* ------------------------------------------------------------------------
     3. Save Contact: builds a .vcf file and downloads it as "JC Smiley.vcf"
     ------------------------------------------------------------------------ */
  const vcardEscape = s => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

  function buildVCard() {
    const fullName = CONFIG.firstName + " " + CONFIG.lastName;
    return [
      "BEGIN:VCARD",
      "VERSION:3.0",
      "N:" + vcardEscape(CONFIG.lastName) + ";" + vcardEscape(CONFIG.firstName) + ";;;",
      "FN:" + vcardEscape(fullName),
      "ORG:" + vcardEscape(CONFIG.organisation),
      "TEL;TYPE=CELL,VOICE:" + e164,
      "EMAIL;TYPE=INTERNET:" + CONFIG.email,
      "NOTE:" + vcardEscape(CONFIG.note),
      "END:VCARD"
    ].join("\r\n") + "\r\n";
  }

  function downloadContact() {
    const blob = new Blob([buildVCard()], { type: "text/vcard;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = CONFIG.firstName + " " + CONFIG.lastName + ".vcf";
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  }

  /* ------------------------------------------------------------------------
     4. Confetti (yellow, coral, sage). Skipped for reduced-motion visitors.
     ------------------------------------------------------------------------ */
  const canvas = $("#confetti");
  let confettiRunning = false;

  function fireConfetti(originEl) {
    if (!canvas || prefersReducedMotion() || confettiRunning) return;
    confettiRunning = true;

    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = window.innerWidth, h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const rect = originEl ? originEl.getBoundingClientRect() : { left: w / 2, top: h / 2, width: 0, height: 0 };
    const ox = rect.left + rect.width / 2;
    const oy = rect.top + rect.height / 2;

    const pieces = Array.from({ length: 90 }, () => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.2;
      const speed = 6 + Math.random() * 9;
      return {
        x: ox, y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: 6 + Math.random() * 6,
        rot: Math.random() * Math.PI * 2,
        vr: (Math.random() - 0.5) * 0.35,
        color: CONFIG.confettiColors[Math.floor(Math.random() * CONFIG.confettiColors.length)]
      };
    });

    const duration = 2400;
    const start = performance.now();

    function frame(now) {
      const t = now - start;
      ctx.clearRect(0, 0, w, h);
      const fade = t > duration - 600 ? Math.max(0, (duration - t) / 600) : 1;
      pieces.forEach(p => {
        p.vy += 0.32;          // gravity
        p.vx *= 0.99;          // air drag
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = fade;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        ctx.restore();
      });
      if (t < duration && !prefersReducedMotion()) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
        confettiRunning = false;
      }
    }
    requestAnimationFrame(frame);
  }

  $$('[data-action="save"]').forEach(btn => {
    btn.addEventListener("click", () => {
      downloadContact();
      fireConfetti(btn);
      showToast(CONFIG.saveMessage, 6000);
    });
  });

  /* ------------------------------------------------------------------------
     5. Share: the phone's share sheet if available, otherwise copy the link
     ------------------------------------------------------------------------ */
  $$('[data-action="share"]').forEach(btn => {
    btn.addEventListener("click", async () => {
      const data = { title: CONFIG.shareTitle, text: CONFIG.shareText, url: pageUrl() };
      if (navigator.share) {
        try { await navigator.share(data); } catch (err) { /* person closed the share sheet */ }
        return;
      }
      try {
        await navigator.clipboard.writeText(data.url);
        showToast(CONFIG.linkCopiedMessage, 3000);
      } catch (err) {
        showToast(data.url, 8000);   // last resort: show the link so it can be copied by hand
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. Dad jokes: change every 15 seconds, Next button, Pause button.
        Auto-rotation stops for reduced-motion visitors, while hovering or
        focusing the joke area, and while the tab is hidden.
     ------------------------------------------------------------------------ */
  const jokeText  = $("#joke-text");
  const jokeNext  = $("#joke-next");
  const jokePause = $("#joke-pause");
  const jokeLive  = $("#joke-live");

  if (jokeText && CONFIG.jokes.length) {
    let index = 0;
    let timer = null;
    let userPaused = false;
    let hovering = false;

    function showJoke(i, announce) {
      index = (i + CONFIG.jokes.length) % CONFIG.jokes.length;
      const apply = () => {
        jokeText.textContent = CONFIG.jokes[index];
        jokeText.classList.remove("is-changing");
      };
      if (prefersReducedMotion()) { apply(); }
      else { jokeText.classList.add("is-changing"); setTimeout(apply, 180); }
      if (announce && jokeLive) jokeLive.textContent = CONFIG.jokes[index];   // screen readers hear manual changes only
    }

    function stopTimer() { clearInterval(timer); timer = null; }
    function startTimer() {
      stopTimer();
      if (userPaused || hovering || prefersReducedMotion() || document.hidden) return;
      timer = setInterval(() => showJoke(index + 1, false), CONFIG.jokeSeconds * 1000);
    }

    function syncPauseButton() {
      if (!jokePause) return;
      jokePause.hidden = prefersReducedMotion();       // nothing to pause when it never auto-rotates
      const label = $("span", jokePause);
      const icon = $("use", jokePause);
      if (label) label.textContent = userPaused ? "Play jokes" : "Pause jokes";
      if (icon) icon.setAttribute("href", userPaused ? "#i-play" : "#i-pause");
    }

    jokeNext && jokeNext.addEventListener("click", () => { showJoke(index + 1, true); startTimer(); });
    jokePause && jokePause.addEventListener("click", () => { userPaused = !userPaused; syncPauseButton(); startTimer(); });

    const jokeArea = jokeText.closest("section");
    if (jokeArea) {
      jokeArea.addEventListener("mouseenter", () => { hovering = true; stopTimer(); });
      jokeArea.addEventListener("mouseleave", () => { hovering = false; startTimer(); });
      jokeArea.addEventListener("focusin", () => { hovering = true; stopTimer(); });
      jokeArea.addEventListener("focusout", () => { hovering = false; startTimer(); });
    }
    document.addEventListener("visibilitychange", startTimer);
    motionQuery.addEventListener && motionQuery.addEventListener("change", () => { syncPauseButton(); startTimer(); });

    jokeText.textContent = CONFIG.jokes[0];
    syncPauseButton();
    startTimer();
  }

  /* ------------------------------------------------------------------------
     7. QR code of this page's web address (library: vendor/qrcode.js, MIT)
     ------------------------------------------------------------------------ */
  const qrBox = $("#qr");
  if (qrBox && typeof qrcode === "function") {
    try {
      const qr = qrcode(0, "M");
      qr.addData(pageUrl());
      qr.make();
      qrBox.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
      $$("svg [fill]", qrBox).forEach(el => {
        if (el.getAttribute("fill") === "black") el.setAttribute("fill", "#1F3A5F");
      });
      const svg = $("svg", qrBox);
      if (svg) svg.setAttribute("aria-hidden", "true");
    } catch (err) {
      qrBox.innerHTML = "";   // box hides itself when empty
    }
  }

  /* ------------------------------------------------------------------------
     8. Phone menu: button opens and closes the dropdown navigation.
        Closes when a link is chosen, when Escape is pressed, or on a wide screen.
     ------------------------------------------------------------------------ */
  const header  = $("#site-header");
  const menuBtn = $("#menu-btn");
  const nav     = $("#site-nav");

  if (header && menuBtn && nav) {
    const setMenu = open => {
      header.classList.toggle("is-open", open);
      menuBtn.setAttribute("aria-expanded", String(open));
    };
    menuBtn.addEventListener("click", () => setMenu(!header.classList.contains("is-open")));
    $$("a", nav).forEach(a => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", e => {
      if (e.key === "Escape" && header.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); }
    });
    window.matchMedia("(min-width: 900px)").addEventListener("change", e => { if (e.matches) setMenu(false); });
  }

  /* ------------------------------------------------------------------------
     9. Highlight the menu link for the section you are looking at
     ------------------------------------------------------------------------ */
  if (nav && "IntersectionObserver" in window) {
    const links = $$('a[href^="#"]', nav);
    const sections = links.map(a => $(a.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => {
          if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-40% 0px -55% 0px" });
    sections.forEach(sec => observer.observe(sec));
  }
})();
