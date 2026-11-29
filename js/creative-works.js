/* Creative Works on the homepage: four headed galleries rendered from js/creative-works-data.js (window.CREATIVE).
   Add images to the data file, not here. Must load before main.js so the scroll reveals pick the new elements up. */
(function () {
  "use strict";
  var host = document.getElementById("creativeGroups"), SECTIONS = window.CREATIVE || [];
  if (!host) return;
  function esc(t) { return String(t == null ? "" : t).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  var all = [], html = "";
  SECTIONS.forEach(function (sec, si) {
    var items = (sec.items || []).filter(function (it) { return it && it.src; });
    html += '<div class="cw-sec" id="' + esc(sec.id) + '">' +
      '<div class="cw-head" data-reveal><span class="cw-head__n">' + pad(si + 1) + '</span><div><h3 class="cw-head__t">' + esc(sec.title) + "</h3>" +
      (sec.note ? '<p class="cw-head__p">' + esc(sec.note) + "</p>" : "") + "</div></div>";
    if (items.length) {
      html += '<ul class="cw-grid">' + items.map(function (it) {
        var n = all.length; all.push({ src: it.src, alt: it.alt || sec.title, sec: sec.title });
        return '<li class="cw-item" data-reveal><button type="button" class="cw-card" data-i="' + n + '" aria-label="Open larger preview: ' + esc(it.alt || sec.title) + '"' +
          (it.ratio ? ' style="aspect-ratio:' + esc(it.ratio) + '"' : "") + '><img loading="lazy" decoding="async" src="' + esc(it.src) + '" alt="' + esc(it.alt || sec.title) + '"></button></li>';
      }).join("") + "</ul>";
    } else {
      html += '<div data-reveal><div class="cw-empty"><span>' + esc(sec.title) + " · add images in js/creative-works-data.js</span></div></div>";
    }
    html += "</div>";
  });
  host.innerHTML = html;

  /* larger preview (same page, no navigation) */
  var lb = document.getElementById("lightbox"), lbImg = document.getElementById("lbImg"), lbCap = document.getElementById("lbCap"),
      prevB = document.getElementById("lbPrev"), nextB = document.getElementById("lbNext"), closeB = document.getElementById("lbClose"), cur = -1, opener = null;
  if (!lb) return;
  function show(i) {
    cur = (i + all.length) % all.length;
    lbImg.src = all[cur].src; lbImg.alt = all[cur].alt;
    lbCap.textContent = all[cur].sec + "  ·  " + pad(cur + 1) + " / " + pad(all.length);
    prevB.hidden = nextB.hidden = all.length < 2;
  }
  function open(i, from) { opener = from; show(i); lb.hidden = false; document.documentElement.classList.add("lb-open"); closeB.focus(); }
  function close() { lb.hidden = true; lbImg.removeAttribute("src"); document.documentElement.classList.remove("lb-open"); if (opener && opener.focus) opener.focus(); }
  host.addEventListener("click", function (e) { var b = e.target.closest ? e.target.closest(".cw-card") : null; if (b) open(parseInt(b.getAttribute("data-i"), 10), b); });
  closeB.addEventListener("click", close);
  prevB.addEventListener("click", function () { show(cur - 1); });
  nextB.addEventListener("click", function () { show(cur + 1); });
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__fig")) close(); });
  document.addEventListener("keydown", function (e) {
    if (lb.hidden) return;
    if (e.key === "Escape") { e.stopImmediatePropagation(); close(); }
    else if (e.key === "ArrowLeft") show(cur - 1);
    else if (e.key === "ArrowRight") show(cur + 1);
    else if (e.key === "Tab") {
      var f = lb.querySelectorAll("button:not([hidden])"), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  var tsx = null;
  lb.addEventListener("touchstart", function (e) { tsx = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", function (e) {
    if (tsx === null) return; var dx = e.changedTouches[0].clientX - tsx; tsx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
