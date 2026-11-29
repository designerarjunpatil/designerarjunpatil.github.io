(function () {
  "use strict";
  var S = window.SITE;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function esc(t) { return String(t).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* ---------- Render: services ---------- */
  /* image areas under each service title: appear only when you add images in js/content.js (services[].previews) */
  function previews(s) {
    var list = (s.previews || []).filter(function (v) { return v.src; });   // only real images are shown; empty slots stay hidden
    if (!list.length) return "";
    return '<div class="svc__show">' + (s.showcase ? '<p class="svc__cap">' + esc(s.showcase) + "</p>" : "") +
      '<ul class="svc__previews" data-n="' + list.length + '">' + list.map(function (v) {
        return '<li class="svc__pv' + (v.src ? "" : " svc__pv--empty") + '">' +
          (v.src ? '<img loading="lazy" decoding="async" src="' + esc(v.src) + '" alt="' + esc(v.label || s.title) + '">' : "") +
          '<span class="svc__pvl">' + esc(v.label || "") + "</span></li>";
      }).join("") + "</ul></div>";
  }
  var rots = [-1.2, 1, -.8, 1.2, -1, .9];
  var stack = $("#servicesStack");
  S.services.forEach(function (s, i) {
    var c = el("article", "svc");
    c.style.setProperty("--i", i);
    c.style.setProperty("--c", s.color);
    c.style.setProperty("--rot", rots[i % rots.length] + "deg");
    c.setAttribute("data-reveal", "");
    c.innerHTML =
      '<span class="svc__num" aria-hidden="true">' + pad(i + 1) + "</span>" +
      '<div class="svc__head"><h3 class="svc__title">' + esc(s.title) + "</h3>" + previews(s) + "</div>" +
      '<div class="svc__body"><p class="svc__desc">' + esc(s.desc) + '</p><ul class="svc__tags">' +
      s.tags.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" +
      '<a class="svc__link" href="#contact" data-service="' + esc(s.title) + '">Discuss this service <span aria-hidden="true">→</span></a></div>';
    stack.appendChild(c);
  });

  /* ---------- Render: process ---------- */
  var pgrid = $("#processGrid");
  S.process.forEach(function (p, i) {
    var d = el("article", "step");
    d.setAttribute("data-reveal", "");
    d.style.setProperty("--d", (i * 0.12) + "s");
    d.innerHTML = '<span class="step__n">' + pad(i + 1) + "</span><h3>" + esc(p.title) + "</h3><p>" + esc(p.text) + "</p>";
    pgrid.appendChild(d);
  });

  /* ---------- Render: professional journey (editorial timeline) ---------- */
  var jl = $("#journeyList");
  S.journey.forEach(function (j, i) {
    var parts = j.period.split(" – ");
    var now = /present/i.test(j.period);
    var li = el("li", "jrow");
    li.setAttribute("data-reveal", "");
    li.innerHTML =
      '<div class="jrow__when"><span class="jrow__start">' + esc(parts[0]) + "</span>" + (parts[1] ? '<span class="jrow__end">to ' + esc(parts[1]) + "</span>" : "") + "</div>" +
      '<span class="jrow__dot" aria-hidden="true"></span>' +
      '<div class="jrow__body"><span class="jrow__chapter">Chapter ' + pad(i + 1) + "</span>" +
      '<h3 class="jrow__title">' + esc(j.title) + "</h3>" +
      (j.role ? '<p class="jrow__role">' + esc(j.role) + "</p>" : "") +
      (j.desc ? '<p class="jrow__desc">' + esc(j.desc) + "</p>" : "") +
      (now ? '<span class="pill jrow__now"><span class="pill__dot"></span>Current</span>' : "") + "</div>";
    jl.appendChild(li);
  });

  /* ---------- Render: visual archive ---------- */
  var layout = [
    { l: 3, t: 4, w: 20, r: -5, s: 0.07 }, { l: 30, t: 0, w: 17, r: 4, s: -0.04 },
    { l: 55, t: 6, w: 22, r: -3, s: 0.08 }, { l: 80, t: 1, w: 16, r: 6, s: -0.06 },
    { l: 9, t: 33, w: 18, r: 4, s: -0.08 }, { l: 34, t: 30, w: 24, r: -3, s: 0.05 },
    { l: 66, t: 36, w: 19, r: 5, s: -0.03 }, { l: 5, t: 70, w: 21, r: -4, s: 0.06 },
    { l: 37, t: 68, w: 19, r: 3, s: -0.07 }, { l: 68, t: 70, w: 21, r: -5, s: 0.04 }
  ];

  var field = $("#archiveField");
  S.gallery.slice(0, layout.length).forEach(function (g, i) {
    var p = layout[i];
    var slot = el("figure", "slot" + (g.src ? "" : " slot--empty"));
    slot.style.left = p.l + "%"; slot.style.top = p.t + "%"; slot.style.width = p.w + "%";
    slot.style.setProperty("--rot", p.r + "deg");
    slot.setAttribute("data-speed", p.s);
    if (g.ratio) slot.style.aspectRatio = g.ratio;   // show each creative at its own proportions (no cropping)
    slot.setAttribute("data-reveal", "clip");
    if (g.src) { slot.innerHTML = '<div class="slot__in"><img loading="lazy" decoding="async" src="' + esc(g.src) + '" alt="' + esc(g.label || "Design work by Arjun Gawande Patil") + '"></div>'; }
    else { slot.innerHTML = '<div class="slot__in"><b>' + pad(i + 1) + "</b><span>Add your work</span></div>"; }
    field.appendChild(slot);
  });

  /* ---------- Render: toolkit ---------- */
  var tg = $("#toolkitGrid");
  S.toolGroups.forEach(function (g) {
    var gl = el("p", "toolkit__group", esc(g.label));
    gl.setAttribute("data-reveal", "");
    tg.appendChild(gl);
    var grid = el("div", "toolkit__grid");
    g.tools.forEach(function (t, i) {
      var d = el("div", "tool tool--logo");
      d.style.setProperty("--rot", ((i % 3) - 1) * 1.6 + "deg");
      d.style.setProperty("--d", (i % 4) * 0.09 + "s");
      d.setAttribute("data-reveal", "");
      d.innerHTML = '<img loading="lazy" decoding="async" src="' + esc(t.icon) + '" alt="">' + "<h3>" + esc(t.name) + "</h3><p>" + esc(t.note) + "</p>";
      grid.appendChild(d);
    });
    tg.appendChild(grid);
  });

  /* ---------- Render: projects ---------- */
  var pg = $("#projectsGrid");
  S.projects.forEach(function (p, i) {
    var card = el("a", "proj");
    card.href = "projects/" + p.slug + "/" + (location.protocol === "file:" ? "index.html" : "");  /* clean /projects/name/ on a server; index.html when opened from a folder */
    card.setAttribute("aria-label", p.title + " – view case study");
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--d", (i % 2) * 0.12 + "s");
    var view = '<span class="proj__view">View case study</span>';
    var media = p.image
      ? '<div class="proj__img has-img"><img loading="lazy" decoding="async" src="' + esc(p.image) + '" alt="' + esc(p.title) + '">' + view + "</div>"
      : '<div class="proj__img"><span>Project image placeholder</span>' + view + "</div>";
    card.innerHTML = media +
      '<div class="proj__meta"><h3 class="proj__title">' + esc(p.title) + '</h3><span class="proj__cat">' + esc(p.category) + (p.client ? " · " + esc(p.client) : "") + "</span></div>" +
      (p.desc ? '<p class="proj__desc">' + esc(p.desc) + "</p>" : "");
    pg.appendChild(card);
  });

  /* ---------- Statistics: quiet count-up when the row scrolls into view ---------- */
  (function () {
    var nums = document.querySelectorAll(".stat__n[data-count]");
    if (!nums.length) return;
    var reduceMotion = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    function run(n) {
      var to = parseInt(n.getAttribute("data-count"), 10), suf = n.getAttribute("data-suffix") || "", t0 = null, dur = 1400;
      function frame(t) {
        if (t0 === null) t0 = t;
        var k = Math.min(1, (t - t0) / dur), v = Math.round(to * (1 - Math.pow(1 - k, 3)));
        n.textContent = pad(v) + suf;
        if (k < 1) requestAnimationFrame(frame);
      }
      n.textContent = pad(0) + suf;
      requestAnimationFrame(frame);
    }
    if (reduceMotion || !("IntersectionObserver" in window)) return;   // the final numbers are already in the markup
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); so.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { so.observe(n); });
  })();

  /* ---------- Render: videos ---------- */
  var vg = $("#videosGrid");
  function ytId(u) {
    if (!u) return "";
    var m = String(u).match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([A-Za-z0-9_-]{11})/);
    return m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(u) ? u : "");
  }
  if (vg) (S.videos || []).forEach(function (v, i) {
    var id = ytId(v.youtube), file = v.file || "", has = !!(id || file), card = el(has ? "button" : "div", "vid" + (has ? "" : " vid--empty"));
    card.setAttribute("data-reveal", "");
    card.style.setProperty("--d", (i % 3) * 0.1 + "s");
    var thumb = v.thumb || (id ? "https://i.ytimg.com/vi/" + id + "/hqdefault.jpg" : "");
    if (has) { card.type = "button"; if (id) card.setAttribute("data-yt", id); else { card.setAttribute("data-file", file); if (v.fallback) card.setAttribute("data-fallback", v.fallback); } card.setAttribute("aria-label", "Play reel: " + (v.title || "reel")); }
    card.innerHTML = '<div class="vid__frame">' +
      (thumb ? '<img loading="lazy" decoding="async" src="' + esc(thumb) + '" alt="' + esc(v.title || "Video thumbnail") + '">' : "<span>Reel placeholder · 9:16</span>") +
      (v.preview ? '<video muted loop playsinline preload="none" data-src="' + esc(v.preview) + '"></video>' : "") +
      (has ? '<span class="vid__play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M8 5.5v13l11-6.5z"/></svg></span>' : "") +
      '</div><div class="vid__meta"><h3 class="vid__title">' + esc(v.title || (has ? "Reel" : "Reel title")) + '</h3>' +
      '<span class="vid__cat">' + esc(v.category || (has ? "" : "Add a reel")) + "</span></div>";
    vg.appendChild(card);
    var vv = card.querySelector("video");
    if (vv) {
      card.addEventListener("mouseenter", function () { if (!vv.src) vv.src = vv.getAttribute("data-src"); vv.classList.add("on"); var pr = vv.play(); if (pr && pr.catch) pr.catch(function () {}); });
      card.addEventListener("mouseleave", function () { vv.classList.remove("on"); vv.pause(); });
    }
  });
  var vm = $("#videoModal");
  if (vm && vg) {
    var vf = $("#videoFrame"), lastBtn = null;
    var closeVideo = function () { vm.classList.remove("open"); vm.setAttribute("aria-hidden", "true"); vf.innerHTML = ""; document.documentElement.classList.remove("modal-open"); if (lastBtn) lastBtn.focus(); };
    vg.addEventListener("click", function (e) {
      var b = e.target.closest ? e.target.closest("[data-yt],[data-file]") : null; if (!b) return;
      lastBtn = b;
      var yt = b.getAttribute("data-yt");
      vf.innerHTML = yt
        ? '<iframe src="https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&rel=0&playsinline=1" title="Reel player" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>'
        : (function () {
            var pic = b.querySelector("img"), poster = pic ? pic.getAttribute("src") : "", main = b.getAttribute("data-file"), fb = b.getAttribute("data-fallback");
            // H.264 copy first (plays in every browser); the original file is the second choice
            var srcs = (fb ? [fb, main] : [main]).map(function (u) { return '<source src="' + esc(u) + '" type="video/mp4">'; }).join("");
            return '<video controls autoplay playsinline preload="auto"' + (poster ? ' poster="' + esc(poster) + '"' : "") + ">" + srcs + "</video>";
          })();
      var pv = vf.querySelector("video");
      if (pv) {
        var srcEls = pv.querySelectorAll("source");
        if (srcEls.length) srcEls[srcEls.length - 1].addEventListener("error", function () {
          var m = document.createElement("p"); m.className = "vmodal__err"; m.style.cssText = "position:absolute;inset:auto 16px 16px;color:#fff;font:600 14px var(--body);text-align:center";
          m.textContent = "This reel could not be loaded. Please check that the assets/reels folder was extracted with the website."; vf.style.position = "relative"; vf.appendChild(m);
        });
      }
      vm.classList.add("open"); vm.setAttribute("aria-hidden", "false"); document.documentElement.classList.add("modal-open");
      $("#videoClose").focus();
    });
    vm.addEventListener("click", function (e) { if (e.target === vm || e.target.id === "videoClose") closeVideo(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && vm.classList.contains("open")) closeVideo(); });
  }

  /* ---------- Render: footer links ---------- */
  var links = [
    ["WhatsApp", S.whatsapp, S.phone],
    ["Email", "mailto:" + S.email, S.email],
    ["LinkedIn", S.social.linkedin, "arjun-gawande-patil"]
  ];
  var fl = $("#footerLinks");
  links.forEach(function (l) {
    if (!l[1] || /^(mailto|tel):$/.test(l[1])) return;
    var li = el("li");
    var ext = l[1].indexOf("http") === 0 ? ' target="_blank" rel="noopener"' : "";
    li.innerHTML = "<a href=\"" + esc(l[1]) + "\"" + ext + "><span>" + l[0] + "</span>" + esc(l[2]) + "</a>";
    fl.appendChild(li);
  });
  $("#year").textContent = new Date().getFullYear();

  /* ---------- Contact form: service dropdown + "Discuss this service" links ---------- */
  var select = $("#serviceSelect");
  var opts = ['<option value="">Choose a service…</option>']
    .concat((S.serviceOptions || S.services.map(function (s) { return s.title; })).map(function (t) { return "<option>" + esc(t) + "</option>"; }))
    .concat(["<option>Not sure yet, let's talk</option>"]);
  select.innerHTML = opts.join("");
  stack.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("[data-service]") : null;
    if (a) select.value = a.getAttribute("data-service");
  });

  /* ---------- Nav ---------- */
  var nav = $("#nav"), toggle = $("#navToggle"), navLinks = $("#navLinks");
  function closeMenu() { navLinks.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu"); }
  toggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });
  navLinks.addEventListener("click", function (e) { if (e.target.tagName === "A") closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  var sectionMap = { home: "home", about: "home", services: "services", process: "process", journey: "process", work: "work", videos: "work", toolkit: "work", projects: "work", contact: "contact" };
  if ("IntersectionObserver" in window) {
    var so = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        var key = sectionMap[e.target.id];
        navLinks.querySelectorAll("a").forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + key); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(sectionMap).forEach(function (id) { var s = document.getElementById(id); if (s) so.observe(s); });

    var ro = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); ro.unobserve(e.target); } });
    }, { threshold: 0.1, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal]").forEach(function (n) { ro.observe(n); });
    ro.observe($(".footer__giant"));
  } else {
    document.querySelectorAll("[data-reveal],.footer__giant").forEach(function (n) { n.classList.add("in"); });
  }

  /* ---------- Gentle scroll-linked drift + hero mouse drift ---------- */
  var roots = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var mobile = window.matchMedia("(max-width:760px)");
  var ticking = false;
  function update() {
    ticking = false;
    nav.classList.toggle("scrolled", window.scrollY > 20);
    if (jl) {
      var line = window.innerHeight * 0.62;
      jl.querySelectorAll(".jrow").forEach(function (r) { r.classList.toggle("on", r.getBoundingClientRect().top + 14 < line); });
    }
    if (reduce) return;
    var vh = window.innerHeight;
    roots.forEach(function (root) {
      var r = root.getBoundingClientRect();
      if (r.bottom < -200 || r.top > vh + 200) return;
      var p = vh / 2 - (r.top + r.height / 2);
      root.querySelectorAll("[data-speed]").forEach(function (n) {
        if (mobile.matches && n.classList.contains("slot")) { n.style.setProperty("--ty", "0px"); return; }
        n.style.setProperty("--ty", (p * parseFloat(n.getAttribute("data-speed"))).toFixed(1) + "px");
      });
    });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(update); } }
  window.addEventListener("scroll", req, { passive: true });
  window.addEventListener("resize", req);
  update();

  if (!reduce && window.matchMedia("(pointer:fine)").matches) {
    var hero = $("#home");
    hero.addEventListener("mousemove", function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 2;
      hero.querySelectorAll(".float").forEach(function (f, i) { f.style.setProperty("--mx", (x * (i % 2 ? -10 : 10)).toFixed(1) + "px"); });
    });
  }

  /* ---------- Contact form ---------- */
  var form = $("#contactForm"), status = $("#formStatus");
  function setStatus(msg, cls) { status.textContent = msg; status.className = "form__status " + (cls || ""); }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = form.elements;
    if (f.company.value) return; // honeypot
    var bad = [];
    ["name", "email", "type", "message"].forEach(function (n) { f[n].classList.remove("invalid"); });
    if (f.name.value.trim().length < 2) bad.push("name");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) bad.push("email");
    if (!f.type.value) bad.push("type");
    if (f.message.value.trim().length < 10) bad.push("message");
    if (bad.length) {
      bad.forEach(function (n) { f[n].classList.add("invalid"); });
      f[bad[0]].focus();
      setStatus("Please check the highlighted fields.", "err");
      return;
    }
    var data = { name: f.name.value.trim(), email: f.email.value.trim(), service: f.type.value, message: f.message.value.trim() };

    if (S.formEndpoint) {
      setStatus("Sending…");
      fetch(S.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) })
        .then(function (r) {
          if (!r.ok) throw new Error("bad status");
          form.reset(); setStatus("Thank you, your enquiry was sent. I'll reply by email soon.", "ok");
        })
        .catch(function () { setStatus("Sorry, that didn't go through. Please email " + S.email + " directly.", "err"); });
    } else {
      var subject = "Project enquiry: " + data.service;
      var body = "Name: " + data.name + "\nEmail: " + data.email + "\nService: " + data.service + "\n\n" + data.message;
      window.location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      setStatus("Your email app should open with the enquiry ready. It is only sent once you press Send there.", "ok");
    }
  });
})();
