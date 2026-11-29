/* Case-study page renderer. The page HTML only says which project it is (<body data-slug="...">);
   all text and images come from js/content.js (projects) and js/projects-data.js (CASES). */
(function () {
  "use strict";
  var S = window.SITE, C = window.CASES || {};
  var slug = document.body.getAttribute("data-slug");
  var list = S.projects, idx = -1;
  list.forEach(function (p, i) { if (p.slug === slug) idx = i; });
  /* Archived projects (no longer featured) still open from their own address, without the 01 / 07 counter or Previous/Next */
  var archived = false, P = idx >= 0 ? list[idx] : null;
  if (!P) (S.archivedProjects || []).forEach(function (p) { if (p.slug === slug) { P = p; archived = true; } });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  var root = $("#case");
  if (!P) { root.innerHTML = '<div class="wrap cs-missing"><h1 class="big-title">Project not found</h1><a class="btn btn--dark btn--arrow" href="../../index.html#projects">Back to all projects</a></div>'; return; }
  var D = C[slug] || {};
  var prev = archived ? null : list[(idx - 1 + list.length) % list.length], next = archived ? null : list[(idx + 1) % list.length];
  var role = D.role && D.role.length ? D.role : [];
  var intro = D.intro || P.desc;
  var ph = function (t) { return '<div class="cs-ph"><span>' + esc(t) + "</span></div>"; };
  var img = function (src, alt) { return '<img loading="lazy" decoding="async" src="../../' + esc(src) + '" alt="' + esc(alt) + '">'; };

  /* ---------- nav + footer (shared look with the homepage) ---------- */
  var home = "../../index.html";
  var tail = location.protocol === "file:" ? "index.html" : "";
  $("#csNav").innerHTML =
    '<a class="nav__logo" href="' + home + '#home" aria-label="Arjun, home">Arjun<span>.</span></a>' +
    '<nav class="nav__links" id="navLinks" aria-label="Main"><a href="' + home + '#home">Home</a><a href="' + home + '#services">Services</a><a href="' + home + '#process">Process</a><a class="active" href="' + home + '#projects">Work</a><a href="' + home + '#contact">Contact</a></nav>' +
    '<button class="theme" id="themeToggle" type="button" role="switch" aria-checked="false" aria-label="Dark theme"><span class="theme__knob" aria-hidden="true"><svg class="theme__sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M18.7 5.3l-1.6 1.6M6.9 17.1l-1.6 1.6"/></svg><svg class="theme__moon" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a.7.7 0 0 0-.9-.9A9.9 9.9 0 1 0 21.4 15.5a.7.7 0 0 0-.9-.9z"/></svg></span></button>' +
    '<a class="btn btn--dark btn--sm nav__cta" href="' + home + '#contact">Request a Quote</a>' +
    '<button class="nav__toggle" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span></button>';
  var links = [["WhatsApp", S.whatsapp, S.phone], ["Email", "mailto:" + S.email, S.email], ["LinkedIn", S.social.linkedin, "arjun-gawande-patil"]]
    .filter(function (l) { return l[1]; })
    .map(function (l) { return '<li><a href="' + esc(l[1]) + '"' + (l[1].indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "") + "><span>" + l[0] + "</span>" + esc(l[2]) + "</a></li>"; }).join("");
  $("#csFooter").innerHTML =
    '<div class="wrap footer__top cs-footer"><div class="footer__pitch"><p class="eyebrow" data-reveal>Contact</p>' +
    '<h2 class="footer__title" data-reveal>Have a project in mind? Let\'s create something <em>remarkable together.</em></h2>' +
    '<ul class="footer__links">' + links + '</ul></div>' +
    '<a class="btn btn--dark btn--arrow" href="' + home + '#contact" data-reveal>Request a Quote</a></div>' +
    '<div class="wrap footer__bottom"><span>© ' + new Date().getFullYear() + ' Arjun Gawande Patil. All rights reserved.</span><span>Graphic &amp; Brand Designer · Pune, India</span></div>';

  /* ---------- A. hero ---------- */
  /* a text field may hold several paragraphs, separated by a blank line */
  function paras(t, cls) { return String(t).split(/\n\s*\n/).map(function (x) { return '<p class="' + cls + '" data-reveal>' + esc(x.trim()) + "</p>"; }).join(""); }
  function ratioNum(r) { var m = String(r || "").split("/"); var a = parseFloat(m[0]), b = parseFloat(m[1]); return a > 0 && b > 0 ? a / b : 0; }
  /* two frames with known ratios share one height: column widths follow their ratios */
  function cols(a, b) { var x = ratioNum(a.ratio), y = ratioNum(b.ratio); return x && y ? ' style="grid-template-columns:minmax(0,' + x.toFixed(4) + "fr) minmax(0," + y.toFixed(4) + 'fr)"' : ""; }
  var meta = [["Category", P.category]];
  if (D.type) meta.push(["Type", D.type]);
  if (D.year) meta.push(["Year", D.year]);
  if (P.client) meta.push(["Client", P.client]);
  var html = '<section class="cs-hero"><div class="wrap">' +
    '<a class="cs-back" href="' + home + '#projects"><span aria-hidden="true">←</span> All projects</a>' +
    '<p class="eyebrow cs-hero__n" data-reveal>Case study' + (archived ? "" : " · " + pad(idx + 1) + " / " + pad(list.length)) + "</p>" +
    '<h1 class="cs-title"><span class="cs-title__in">' + esc(P.title) + "</span></h1>" +
    '<div class="cs-hero__row"><p class="cs-intro" data-reveal>' + esc(intro) + '</p><dl class="cs-meta" data-reveal>' +
    meta.map(function (m) { return "<div><dt>" + m[0] + "</dt><dd>" + esc(m[1]) + "</dd></div>"; }).join("") + "</dl></div>" +
    (D.noCover && !D.cover ? "" : '<div class="cs-cover" data-reveal="img" id="csCover"' + (D.coverRatio ? ' style="--r:' + esc(D.coverRatio) + '"' : "") + ">" + (D.cover ? img(D.cover, P.title + " – main visual") : ph("Main project visual · add cover image")) + "</div>") + "</div></section>";

  /* ---------- B + C. overview and role ---------- */
  html += '<section class="cs-sec cs-about"><div class="wrap cs-about__grid">' +
    '<div><p class="eyebrow" data-reveal>Project overview</p>' +
    (D.overview ? paras(D.overview, "cs-lead") : '<div data-reveal>' + ph("Overview · what this brand / project is about") + "</div>") +
    '<p class="eyebrow cs-sub" data-reveal>The objective</p>' +
    (D.objective ? paras(D.objective, "cs-text") : '<div data-reveal>' + ph("Objective · the brief or creative challenge") + "</div>") + "</div>" +
    '<div><p class="eyebrow" data-reveal>My role &amp; contribution</p><ol class="cs-role">' +
    (role.length ? role.map(function (r, i) { return '<li data-reveal style="--d:' + i * 0.08 + 's"><span>' + pad(i + 1) + "</span>" + esc(r) + "</li>"; }).join("") : '<li data-reveal class="cs-role__empty">' + ph("Role · add what you worked on") + "</li>") + "</ol></div></div></section>";

  /* ---------- D. creative process ---------- */
  var steps = D.process || [];
  html += '<section class="cs-sec cs-process"><div class="wrap"><p class="eyebrow" data-reveal>Creative process</p>';
  if (D.processText) html += '<div class="cs-prose' + (steps.length ? " cs-prose--above" : "") + '">' + paras(D.processText, "cs-text") + "</div>";
  if (steps.length) {
    html += '<div class="cs-steps">' + steps.map(function (s, i) {
      return '<article class="cs-step' + (s.src ? "" : " cs-step--text") + '" data-reveal><span class="cs-step__n">' + pad(i + 1) + "</span><div><h3>" + esc(s.title) + "</h3>" + (s.text ? "<p>" + esc(s.text) + "</p>" : "") + "</div>" +
        (s.src ? '<figure class="cs-frame" data-reveal="img">' + img(s.src, s.title) + "</figure>" : "") + "</article>";
    }).join("") + "</div>";
  } else if (!D.processText) {
    html += '<div data-reveal>' + ph("Creative process · add concept, visual direction, typography & colour, development and execution notes (only what you can show)") + "</div>";
  }
  html += "</div></section>";

  /* ---------- E. final design presentation ---------- */
  var g = D.gallery || [];
  if (!g.length) {   // placeholder composition: one frame per thing you did on this project
    var lay = ["full", "half", "wide", "half", "tall"];
    g = (role.length ? role : ["Final design"]).map(function (r, i) { return { src: "", label: r, layout: lay[i % lay.length] }; });
  }
  function frame(it, i) {
    var ratio = it.ratio ? ' style="--r:' + esc(it.ratio) + '"' : "";
    return '<figure class="cs-frame cs-frame--' + (it.layout || "full") + (it.src ? "" : " cs-frame--empty") + '" data-reveal="img"' + ratio + ">" +
      (it.src ? img(it.src, it.label || P.title) : '<div class="cs-ph"><span>' + esc(it.label || "Final design") + " · add image</span></div>") + "</figure>";
  }
  var fin = "", i2 = 0, curGroup = "";
  /* optional  group: "Logo Design"  on a gallery item starts a sub-heading; images pair up only within one group */
  var same = function (a, b) { return (a.group || "") === (b.group || ""); };
  while (i2 < g.length) {
    var it = g[i2], L = it.layout || "full", nx = g[i2 + 1];
    /* two single "half" images from different groups sit side by side, each under its own heading */
    var cross = L === "half" && nx && (nx.layout || "full") === "half" && it.group && nx.group && it.group !== nx.group &&
      (i2 === 0 || (g[i2 - 1].group || "") !== it.group) && (!g[i2 + 2] || (g[i2 + 2].group || "") !== nx.group);
    if (cross) {
      var cell = function (x) { return '<div class="cs-cell"><h3 class="cs-group" data-reveal>' + esc(x.group) + "</h3>" + frame(x) + "</div>"; };
      fin += '<div class="cs-row cs-row--half cs-row--groups"' + cols(it, nx) + ">" + cell(it) + cell(nx) + "</div>"; curGroup = nx.group; i2 += 2; continue;
    }
    if (it.group && it.group !== curGroup) { fin += '<h3 class="cs-group" data-reveal>' + esc(it.group) + "</h3>"; curGroup = it.group; }
    if (L === "third" && g[i2 + 2] && same(it, g[i2 + 1]) && same(it, g[i2 + 2]) && (g[i2 + 1].layout || "full") === "third" && (g[i2 + 2].layout || "full") === "third") {
      fin += '<div class="cs-row cs-row--third">' + frame(it) + frame(g[i2 + 1]) + frame(g[i2 + 2]) + "</div>"; i2 += 3;
    }
    else if (L === "half" && g[i2 + 1] && same(it, g[i2 + 1]) && (g[i2 + 1].layout || "full") === "half") { fin += '<div class="cs-row cs-row--half"' + cols(it, g[i2 + 1]) + ">" + frame(it) + frame(g[i2 + 1]) + "</div>"; i2 += 2; }
    else if (L === "wide" && g[i2 + 1] && same(it, g[i2 + 1])) { fin += '<div class="cs-row cs-row--wide">' + frame(it) + frame(Object.assign({}, g[i2 + 1], { layout: "tall" })) + "</div>"; i2 += 2; }
    else { fin += '<div class="cs-row">' + frame(it) + "</div>"; i2++; }
  }
  html += '<section class="dark cs-final"><div class="wrap"><p class="eyebrow eyebrow--light" data-reveal>Final design presentation</p>' +
    '<h2 class="big-title big-title--light cs-final__t" data-reveal>The final<br><em>work</em></h2>' + fin + "</div></section>";

  /* ---------- F. conclusion + navigation ---------- */
  html += '<section class="cs-sec cs-end"><div class="wrap"><p class="eyebrow" data-reveal>Project summary</p>' +
    (D.summary ? paras(D.summary, "cs-lead") : '<div data-reveal>' + ph("Summary · a short closing paragraph") + "</div>") +
    (archived ? "" : '<div class="cs-pager">' +
    '<a class="cs-pager__a" href="../' + prev.slug + '/' + tail + '" data-reveal><span>← Previous</span><b>' + esc(prev.title) + "</b></a>" +
    '<a class="cs-pager__a cs-pager__a--next" href="../' + next.slug + '/' + tail + '" data-reveal><span>Next project →</span><b>' + esc(next.title) + "</b></a></div>") +
    '<div class="cs-all" data-reveal><a class="btn btn--dark btn--arrow" href="' + home + '#projects">Back to all projects</a></div></div></section>';

  root.innerHTML = html;

  /* ---------- behaviour: nav, reveals, hero depth ---------- */
  var nav = $("#csNav"), tg = $("#navToggle"), nl = $("#navLinks");
  tg.addEventListener("click", function () { var o = nl.classList.toggle("open"); tg.setAttribute("aria-expanded", o); tg.setAttribute("aria-label", o ? "Close menu" : "Open menu"); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") nl.classList.remove("open"); });
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var els = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && !reduce) {
    var ro = new IntersectionObserver(function (en) { en.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } }); }, { threshold: 0, rootMargin: "0px 0px -9% 0px" });
    els.forEach(function (e) { ro.observe(e); });
  } else { els.forEach(function (e) { e.classList.add("in"); }); }
  setTimeout(function () { var t = document.querySelector(".cs-title"); if (t) t.classList.add("in"); }, 60);
  var cover = $("#csCover"), tick = false;
  function onScroll() {
    nav.classList.toggle("scrolled", window.scrollY > 40);
    if (reduce || !cover || tick) return; tick = true;
    requestAnimationFrame(function () { tick = false; var y = Math.min(window.scrollY, 900); cover.style.setProperty("--py", Math.max(-cover.offsetHeight * .035, y * -.05).toFixed(1) + "px");   /* never moves further than the image overscan, so no edge shows */ });
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
})();
