/* Page transitions between the homepage and case-study pages: a dark panel wipes up, the next page wipes away.
   Pure enhancement: if anything fails, links simply work normally. Skipped for reduced motion. */
(function () {
  "use strict";
  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  setTimeout(function () { root.classList.remove("pt-cover"); }, 1400);
  window.addEventListener("pageshow", function (e) { if (e.persisted) { root.classList.remove("pt-leave", "pt-cover"); } });
  if (reduce) return;
  document.addEventListener("click", function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
    var href = a.getAttribute("href");
    if (!href || href.charAt(0) === "#" || /^(mailto|tel|javascript):/i.test(href)) return;
    var u; try { u = new URL(a.href, location.href); } catch (err) { return; }
    if (u.protocol !== location.protocol || u.host !== location.host) return;
    if (u.pathname === location.pathname && u.search === location.search) return;   // same page (hash only)
    e.preventDefault();
    try { sessionStorage.setItem("pt", "1"); } catch (err) {}
    root.classList.add("pt-leave");
    setTimeout(function () { location.href = a.href; }, 560);
  });
})();
