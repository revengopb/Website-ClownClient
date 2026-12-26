/* ============================================================
   CLOWNCLIENT — UI engine v2 (vanilla JS, zero deps)
   ============================================================ */
(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isTouch = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* ---------- Lucide-style SVG icon set ---------- */
  var ICONS = {
    home:   '<path d="m3 10 9-7 9 7v10a2 2 0 0 1-2 2h-4v-7H10v7H6a2 2 0 0 1-2-2z"/>',
    download:'<path d="M12 3v12m0 0 4-4m-4 4-4-4M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/>',
    star:   '<path d="m12 3 2.4 5.4L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.6-.6z"/>',
    wrench: '<path d="M14.7 6.3a4.5 4.5 0 0 0-5.9 5.7L3 17.8 6.2 21l5.8-5.8a4.5 4.5 0 0 0 5.7-5.9l-2.8 2.8-2.4-2.4z"/>',
    play:   '<rect x="2" y="5" width="20" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
    users:  '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.2a3.2 3.2 0 0 1 0 5.8M17.5 20a5.5 5.5 0 0 0-2.6-4.7"/>',
    shield: '<path d="M12 3 2 20h20z"/><path d="M12 10v4m0 3.5v.01"/>',
    help:   '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 0 1 4.5 1.5c0 1.7-2 2-2 3.5"/><circle cx="12" cy="17.4" r=".4"/>',
    zap:    '<path d="M13 2 3 14h7l-1 8 10-12h-7z"/>',
    palette:'<path d="M12 21a9 9 0 1 1 9-9c0 2.5-2 3-3.5 3H16a2 2 0 0 0-1.5 3.3c.3.4.5.8.5 1.2 0 1-1 1.5-3 1.5z"/><circle cx="7.5" cy="10.5" r="1"/><circle cx="12" cy="7.5" r="1"/><circle cx="16.5" cy="10.5" r="1"/>',
    gamepad:'<line x1="6" y1="11" x2="10" y2="11"/><line x1="8" y1="9" x2="8" y2="13"/><line x1="15" y1="12" x2="15.01" y2="12"/><line x1="18" y1="10" x2="18.01" y2="10"/><rect x="2" y="6" width="20" height="12" rx="6"/>',
    crosshair:'<circle cx="12" cy="12" r="9"/><line x1="22" y1="12" x2="18" y2="12"/><line x1="6" y1="12" x2="2" y2="12"/><line x1="12" y1="6" x2="12" y2="2"/><line x1="12" y1="22" x2="12" y2="18"/>',
    sliders:'<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/>',
    package:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    calendar:'<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
    phone:  '<rect x="5" y="2" width="14" height="20" rx="2.5"/><line x1="12" y1="18" x2="12.01" y2="18"/>',
    cpu:    '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
    gauge:  '<path d="m12 14 4-4"/><path d="M3.3 17a10 10 0 1 1 17.4 0"/>',
    alert:  '<path d="M12 3 2 20h20z"/><path d="M12 10v4m0 3.5v.01"/>',
    scroll: '<path d="M19 5V17a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2zM7 20a2 2 0 0 1-2-2V4M9 7h6M9 11h6"/>',
    layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
    grid:   '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
    copy:   '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
    check:  '<path d="m4 12 5 5L20 6"/>',
    arrowR: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
    arrowL: '<path d="M19 12H5m6 6-6-6 6-6"/>',
    arrowUp:'<path d="M12 19V5m-7 7 7-7 7 7"/>',
    sparkles:'<path d="m12 3 1.8 4.8L18.5 9.5l-4.7 1.7L12 16l-1.8-4.8L5.5 9.5l4.7-1.7z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
    brush:  '<path d="m14.6 6.4 3 3L8 19l-4 1 1-4z"/><path d="m13 8 3 3"/>',
    music:  '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
    gem:    '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M11 3 8 9l4 12 4-12-3-6"/><path d="M2 9h20"/>',
    aperture:'<circle cx="12" cy="12" r="10"/><line x1="14.3" y1="9.4" x2="20.5" y2="17"/><line x1="13.4" y1="15.1" x2="7.5" y2="15.1"/><line x1="9.7" y1="14.6" x2="3.5" y2="7"/><line x1="10.6" y1="8.9" x2="16.5" y2="8.9"/>',
    repeat: '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
    user:   '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    image:  '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',
    box:    '<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',
    heart:  '<path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6a5 5 0 1 1 7.5 6.6z"/>',
    layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
    skull:  '<circle cx="12" cy="10" r="7"/><path d="M8 14v4l2 2h4l2-2v-4"/><circle cx="9.5" cy="10" r=".5"/><circle cx="14.5" cy="10" r=".5"/>',
    target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    discord:'<path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.4a14.7 14.7 0 0 1 4.3 1.4 15.9 15.9 0 0 0-13.2 0A14.7 14.7 0 0 1 10.6 3L10.4 3a19.8 19.8 0 0 0-4.9 1.4C2.4 9 1.6 13.5 2 18a19.9 19.9 0 0 0 6 3l.8-1.3c-.6-.2-1.2-.5-1.7-.8l.4-.3a11.5 11.5 0 0 0 9.8 0l.4.3c-.5.3-1.1.6-1.7.8l.8 1.3a19.9 19.9 0 0 0 6-3c.5-5.2-.8-9.7-3.5-13.6zM8.7 15.3c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2zm6.6 0c-1 0-1.8-.9-1.8-2s.8-2 1.8-2 1.8.9 1.8 2-.8 2-1.8 2z"/>',
    youtube:'<path d="M23 12s0-3.9-.5-5.6c-.3-1-1-1.7-2-2C18.7 4 12 4 12 4s-6.7 0-8.5.4c-1 .3-1.7 1-2 2C1 8.1 1 12 1 12s0 3.9.5 5.6c.3 1 1 1.7 2 2C5.3 20 12 20 12 20s6.7 0 8.5-.4c1-.3 1.7-1 2-2 .5-1.7.5-5.6.5-5.6zM10 15.5v-7l6 3.5-6 3.5z"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.5-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.7.3-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.7 1a9.4 9.4 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
    megaphone:'<path d="m3 11 14-7v16L3 13v-2z"/><path d="M3 11v4a2 2 0 0 0 2 2h2l1 4h3l-1.5-6"/><path d="M17 8a4 4 0 0 1 0 8"/>',
    monitor:'<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
    ram:    '<rect x="3" y="8" width="18" height="9" rx="1.5"/><path d="M7 8V5M11 8V5M15 8V5"/><path d="M7 13h2M11 13h2M15 13h2"/>',
    clock:  '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    downloadCloud:'<path d="M12 13v8m0 0 3.5-3.5M12 21l-3.5-3.5"/><path d="M20 17.5A4.5 4.5 0 0 0 17 9a6 6 0 0 0-11.5 1.5A4.5 4.5 0 0 0 6.5 19H12"/>'
  };

  function ic(name, cls) {
    return '<svg class="ic ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
  }
  window.csIcon = ic;

  var LOGO = "https://raw.githubusercontent.com/revengopb/ClownClient-v1/main/app/src/main/res/drawable/clown_splash.jpg";

  var PAGES = [
    { id:"home",     label:"Home",     href:"/",           icon:"home" },
    { id:"download", label:"Download", href:"/download/",  icon:"download" },
    { id:"features", label:"Features", href:"/features/",  icon:"star" },
    { id:"tools",    label:"Tools",    href:"/tools/",     icon:"wrench" },
    { id:"videos",   label:"Videos",   href:"/videos/",    icon:"play" },
    { id:"team",     label:"Team",     href:"/team/",      icon:"users" },
    { id:"notice",   label:"Legal",    href:"/notice/",    icon:"shield" },
    { id:"help",     label:"Help",     href:"/help/",      icon:"help" }
  ];

  /* ---------- Background ---------- */
  function buildBackground() {
    var fx = document.createElement("div");
    fx.className = "bg-fx";
    fx.innerHTML = '<div class="blob b1"></div><div class="blob b2"></div><div class="blob b3"></div>';
    document.body.prepend(fx);
    document.body.insertAdjacentHTML("afterbegin", '<div class="bg-grid"></div>');

    var count = isTouch ? 7 : 14;
    if (reduceMotion) return;
    var html = "";
    for (var i = 0; i < count; i++) {
      var size = (isTouch ? 5 : 6) + Math.random() * (isTouch ? 5 : 9);
      html += '<span class="spark" style="left:' + (Math.random() * 100) + 'vw;width:' + size +
        "px;height:" + size + "px;animation-duration:" + (16 + Math.random() * 20) +
        "s;animation-delay:" + -Math.random() * 22 +
        's;border-radius:' + (Math.random() > 0.5 ? "2px" : "50%") + '"></span>';
    }
    document.body.insertAdjacentHTML("beforeend", html);
  }

  /* ---------- Chrome ---------- */
  function currentPage() { return (document.body.getAttribute("data-page") || "").trim(); }

  function buildChrome() {
    var active = currentPage();

    var links = PAGES.map(function (p) {
      return '<a href="' + p.href + '"' + (p.id === active ? ' class="active" aria-current="page"' : "") + ">" + p.label + "</a>";
    }).join("");

    var nav =
      '<div class="progress" id="scroll-progress"></div>' +
      '<nav class="nav-top">' +
      '<a class="nav-brand" href="/"><img src="' + LOGO + '" alt="ClownClient logo"/><span class="pix">CLOWNCLIENT</span></a>' +
      '<div class="nav-links">' + links + "</div>" +
      '<a class="nav-cta" href="/download/">' + ic("download") + "Download</a></nav>";
    document.body.insertAdjacentHTML("afterbegin", nav);

    var dockItems = PAGES.map(function (p) {
      return '<a href="' + p.href + '"' + (p.id === active ? ' class="active" aria-current="page"' : "") + ">" +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">' + ICONS[p.icon] + "</svg><span>" + p.label + "</span></a>";
    }).join("");
    document.body.insertAdjacentHTML("beforeend",
      '<nav class="dock" aria-label="Mobile navigation">' + dockItems + "</nav>");

    var footLinks = PAGES.map(function (p) { return '<a href="' + p.href + '">' + p.label + "</a>"; }).join("");
    var footer =
      '<button class="to-top" id="to-top" aria-label="Back to top"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5m-7 7 7-7 7 7"/></svg></button>' +
      '<footer class="footer">' +
      '<div class="footer-brand"><img src="' + LOGO + '" alt="ClownClient"/><span class="pix grad-text" style="font-size:.95rem">CLOWNCLIENT</span></div>' +
      '<div class="footer-links">' + footLinks +
      '<a href="https://discord.gg/wcNEvtkjWV" target="_blank" rel="noopener">' + ic("discord") + "Discord</a>" +
      '<a href="https://www.youtube.com/" target="_blank" rel="noopener">' + ic("youtube") + "YouTube</a>" +
      '<a href="https://github.com/revengopb" target="_blank" rel="noopener">' + ic("github") + "GitHub</a></div>" +
      "<small>© 2026 ClownClient Team. All Rights Reserved. ClownClient is free &amp; open-source under GNU GPLv3.</small>" +
      '<p class="disclaimer">NOT AN OFFICIAL MINECRAFT PRODUCT.<br/>NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.</p>' +
      "</footer>";
    document.body.insertAdjacentHTML("beforeend", footer);
  }

  /* ---------- Scroll progress + back to top ---------- */
  function initScrollFx() {
    var bar = document.getElementById("scroll-progress");
    var btn = document.getElementById("to-top");
    var ticking = false;
    function update() {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var p = max > 0 ? h.scrollTop / max : 0;
      if (bar) bar.style.transform = "scaleX(" + p + ")";
      if (btn) btn.classList.toggle("show", h.scrollTop > 500);
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { requestAnimationFrame(update); ticking = true; }
    }, { passive:true });
    if (btn) btn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
    update();
  }

  /* ---------- Reveal + stagger ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) {
      els.forEach(function (el) { el.classList.add("in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var parent = e.target.parentElement;
          if (parent && parent.classList.contains("stagger") && !parent.dataset.staggered) {
            parent.dataset.staggered = "1";
            var kids = Array.prototype.slice.call(parent.querySelectorAll(".reveal"));
            kids.forEach(function (k, i) {
              setTimeout(function () { k.classList.add("in"); }, i * 80);
            });
          } else {
            e.target.classList.add("in");
          }
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.1, rootMargin: "0px 0px -5% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Hero words ---------- */
  function initHeroWords() {
    document.querySelectorAll("[data-words]").forEach(function (el) {
      var words = (el.getAttribute("data-words") || el.textContent.trim()).split(" ");
      el.innerHTML = words.map(function (w, i) {
        return '<span class="word" style="animation-delay:' + (0.12 + i * 0.085) + 's">' + w + "</span>";
      }).join("&nbsp;");
    });
  }

  /* ---------- Spotlight ---------- */
  function initSpotlight() {
    if (isTouch) return;
    document.querySelectorAll(".spot").forEach(function (card) {
      card.addEventListener("pointermove", function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty("--mx", e.clientX - r.left + "px");
        card.style.setProperty("--my", e.clientY - r.top + "px");
      });
    });
  }

  /* ---------- Ripple ---------- */
  function initRipple() {
    document.addEventListener("pointerdown", function (e) {
      var btn = e.target.closest(".btn, .tool-tile");
      if (!btn || reduceMotion) return;
      var r = btn.getBoundingClientRect();
      var d = Math.max(r.width, r.height);
      var s = document.createElement("span");
      s.className = "ripple";
      s.style.width = s.style.height = d + "px";
      s.style.left = (e.clientX - r.left - d / 2) + "px";
      s.style.top = (e.clientY - r.top - d / 2) + "px";
      btn.appendChild(s);
      setTimeout(function () { s.remove(); }, 650);
    });
  }

  /* ---------- Counters ---------- */
  function initCounters() {
    var nodes = document.querySelectorAll("[data-count]");
    if (!nodes.length) return;
    function run(el) {
      var raw = el.getAttribute("data-count");
      var target = parseFloat(raw);
      var dec = (raw.split(".")[1] || "").length;
      var suffix = el.getAttribute("data-suffix") || "";
      if (reduceMotion) { el.textContent = target + suffix; return; }
      var start = null, dur = 1500;
      function step(ts) {
        if (!start) start = ts;
        var t = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (target * eased).toFixed(dec) + suffix;
        if (t < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
    if (!("IntersectionObserver" in window)) { nodes.forEach(run); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nodes.forEach(function (n) { io.observe(n); });
  }

  /* ---------- Copy ---------- */
  function initCopy() {
    document.querySelectorAll("[data-copy]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var text = btn.getAttribute("data-copy");
        var done = function () { toast("Link copied to clipboard!", "check"); };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
        } else { fallback(text); done(); }
      });
    });
    function fallback(text) {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  var toastTimer = null;
  function toast(msg, iconName) {
    var t = document.querySelector(".toast");
    if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
    t.innerHTML = ic(iconName || "check") + "<span>" + msg + "</span>";
    requestAnimationFrame(function () { t.classList.add("show"); });
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2300);
  }
  window.csToast = toast;

  /* ---------- GitHub counts ---------- */
  function initDownloadCounts() {
    var els = document.querySelectorAll("[data-gh-count]");
    if (!els.length) return;
    var FALLBACK = { "v3.1": 4820, "v3": 9640, "v2": 12480, "v1": 13970 };
    els.forEach(function (el) {
      var tag = el.getAttribute("data-gh-count");
      el.textContent = (FALLBACK[tag] || 0).toLocaleString("en-IN");
      fetch("https://api.github.com/repos/revengopb/ClownClient-v1/releases")
        .then(function (r) { return r.ok ? r.json() : Promise.reject(); })
        .then(function (rels) {
          var total = 0;
          rels.forEach(function (rel) { (rel.assets || []).forEach(function (a) { total += a.download_count || 0; }); });
          if (total > 0) {
            var extra = 0;
            try { extra = parseInt(localStorage.getItem("clownclient_extra_downloads") || "0", 10) || 0; } catch (e) {}
            el.textContent = (total + extra).toLocaleString("en-IN");
          }
        }).catch(function () {});
    });
  }

  /* ---------- Video modal ---------- */
  function initVideos() {
    document.querySelectorAll("[data-video]").forEach(function (card) {
      card.addEventListener("click", function () {
        var id = card.getAttribute("data-video");
        var overlay = document.createElement("div");
        overlay.setAttribute("role", "dialog");
        overlay.setAttribute("aria-label", "Video player");
        overlay.style.cssText =
          "position:fixed;inset:0;z-index:200;background:rgba(3,2,10,.85);" +
          "display:flex;align-items:center;justify-content:center;padding:18px;opacity:0;transition:opacity .3s;cursor:zoom-out;";
        overlay.innerHTML =
          '<div style="width:min(960px,100%);border-radius:18px;overflow:hidden;box-shadow:0 40px 100px -20px rgba(0,0,0,.9),0 0 60px -20px rgba(139,92,246,.7);border:1px solid rgba(255,255,255,.15);cursor:default">' +
          '<iframe class="video-frame" src="https://www.youtube-nocookie.com/embed/' + id +
          '?autoplay=1&modestbranding=1&rel=0" allow="autoplay;encrypted-media;fullscreen" allowfullscreen title="ClownClient video"></iframe></div>';
        document.body.appendChild(overlay);
        requestAnimationFrame(function () { overlay.style.opacity = "1"; });
        var close = function () { overlay.style.opacity = "0"; setTimeout(function () { overlay.remove(); }, 300); };
        overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
        document.addEventListener("keydown", function esc(e) {
          if (e.key === "Escape") { close(); document.removeEventListener("keydown", esc); }
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    buildBackground();
    buildChrome();
    initScrollFx();
    initHeroWords();
    initReveal();
    initSpotlight();
    initRipple();
    initCounters();
    initCopy();
    initDownloadCounts();
    initVideos();
  });
})();
