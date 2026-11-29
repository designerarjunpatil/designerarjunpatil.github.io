/* Motion layer: hero depth, line-mask headings, service-card recede, scene indicator, cursor, magnetic buttons.
   Everything here is progressive: without it the page is complete. Skipped for reduced motion where it moves things. */
(function () {
  "use strict";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = window.matchMedia && matchMedia("(hover:hover) and (pointer:fine)").matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* 1 · Headings: split on <br> into masked lines that rise one after another */
  $$(".big-title").forEach(function (h) {
    var parts = h.innerHTML.split(/<br\s*\/?>/i);
    h.innerHTML = parts.map(function (p, i) {
      return '<span class="ln"><span class="ln__in" style="--l:' + i + '">' + p + "</span></span>";
    }).join("");
  });

  /* 2 · Hero depth */
  var hero = $(".hero"), stage = $(".hero__stage");
  var tx = 0, ty = 0, cx = 0, cy = 0, sy = 0, heroOn = true, ticking = false;
  function heroFrame() {
    ticking = false;
    if (!stage) return;
    var s = Math.min(window.scrollY, 900);
    stage.style.setProperty("--nx", (cx * -14).toFixed(1) + "px");
    stage.style.setProperty("--ny", (cy * -8 + s * .1).toFixed(1) + "px");
    stage.style.setProperty("--px", (cx * 10).toFixed(1) + "px");
    stage.style.setProperty("--py", (cy * 6 - s * .035).toFixed(1) + "px");
  }
  function queue() { if (!ticking) { ticking = true; requestAnimationFrame(heroFrame); } }
  if (hero && stage && !reduce) {
    if (fine) hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      cx = (e.clientX - r.left) / r.width - .5; cy = (e.clientY - r.top) / r.height - .5; queue();
    });
    hero.addEventListener("mouseleave", function () { cx = cy = 0; queue(); });
    window.addEventListener("scroll", function () { if (window.scrollY < 1000) queue(); }, { passive: true });
  }

  /* 3 · Service cards recede as the next one stacks over them */
  var cards = $$(".svc");
  function recede() {
    if (reduce || !cards.length) return;
    for (var i = 0; i < cards.length - 1; i++) {
      var a = cards[i].getBoundingClientRect(), b = cards[i + 1].getBoundingClientRect();
      var over = Math.max(0, Math.min(1, (a.bottom - b.top) / (a.height * .9)));
      cards[i].style.scale = (1 - over * .05).toFixed(4);
      cards[i].style.filter = over > .02 ? "brightness(" + (1 - over * .12).toFixed(3) + ")" : "";
    }
  }

  /* 4 · Scene indicator */
  var ap = document.getElementById("aperture"), bar = document.getElementById("apertureBar");
  var apN = document.getElementById("apertureN"), apT = document.getElementById("apertureT");
  var scenes = [["home", "Opening"], ["about", "Why design"], ["services", "Services"], ["process", "Process"],
    ["journey", "Journey"], ["work", "Archive"], ["videos", "Videos"], ["toolkit", "Toolkit"], ["projects", "Projects"], ["creative", "Creative works"], ["contact", "Contact"]]
    .map(function (s) { return { id: s[0], name: s[1], el: document.getElementById(s[0]) }; })
    .filter(function (s) { return s.el; });
  var cur = -1, sayTimer = 0;
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function scene() {
    if (!ap) return;
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    if (bar) bar.style.setProperty("--p", h > 0 ? Math.min(1, y / h).toFixed(4) : 0);
    ap.classList.toggle("show", y > 300);
    var mid = y + innerHeight * .4, idx = 0;
    for (var i = 0; i < scenes.length; i++) if (scenes[i].el.getBoundingClientRect().top + y <= mid) idx = i;
    if (y >= h - 8 && h > 0) idx = scenes.length - 1;
    if (idx !== cur) {
      cur = idx;
      if (apN) apN.textContent = pad(idx + 1);
      if (apT) apT.textContent = scenes[idx].name;
      ap.classList.add("say"); clearTimeout(sayTimer);
      sayTimer = setTimeout(function () { ap.classList.remove("say"); }, 1700);
    }
  }
  if (ap) ap.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" }); });

  var sTick = false;
  function onScroll() {
    if (sTick) return; sTick = true;
    requestAnimationFrame(function () { sTick = false; scene(); recede(); });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  scene(); recede();

  /* 5 · Cursor ring + magnetic buttons (mouse only) */
  var cur$ = document.getElementById("cursor");
  if (cur$ && fine && !reduce) {
    var px = 0, py = 0, x = 0, y = 0, seen = false;
    document.addEventListener("mousemove", function (e) {
      px = e.clientX; py = e.clientY;
      if (!seen) { seen = true; x = px; y = py; cur$.classList.add("on"); requestAnimationFrame(loop); }
    });
    document.addEventListener("mouseleave", function () { cur$.classList.remove("on"); });
    document.addEventListener("mouseenter", function () { if (seen) cur$.classList.add("on"); });
    function loop() {
      x += (px - x) * .2; y += (py - y) * .2;
      cur$.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
      requestAnimationFrame(loop);
    }
    document.addEventListener("mouseover", function (e) {
      var t = e.target.closest ? e.target.closest("a,button,input,select,textarea,label,.svc") : null;
      var proj = e.target.closest ? e.target.closest("a.proj") : null;
      cur$.classList.toggle("hover", !!t && !proj);
      cur$.classList.toggle("view", !!proj);
      var s = cur$.querySelector("span"); if (s && proj) s.textContent = "View";
    });
    $$(".btn").forEach(function (b) {
      var bx = 0, by = 0, tx2 = 0, ty2 = 0, run = false;
      function step() {
        bx += (tx2 - bx) * .18; by += (ty2 - by) * .18;
        b.style.translate = bx.toFixed(2) + "px " + by.toFixed(2) + "px";
        if (Math.abs(tx2 - bx) > .05 || Math.abs(ty2 - by) > .05) requestAnimationFrame(step); else run = false;
      }
      function go() { if (!run) { run = true; requestAnimationFrame(step); } }
      b.addEventListener("mousemove", function (e) {
        var r = b.getBoundingClientRect();
        tx2 = (e.clientX - (r.left + r.width / 2)) * .22; ty2 = (e.clientY - (r.top + r.height / 2)) * .3; go();
      });
      b.addEventListener("mouseleave", function () { tx2 = ty2 = 0; go(); });
    });
  }
})();
