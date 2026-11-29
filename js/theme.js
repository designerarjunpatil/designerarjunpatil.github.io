/* Light / Dark switch. The choice is saved in localStorage and restored in <head> before first paint.
   When supported, the change spreads outward from the switch like an iris (View Transitions API). */
(function () {
  "use strict";
  var root = document.documentElement;
  var btn = document.getElementById("themeToggle");
  if (!btn) return;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) { meta = document.createElement("meta"); meta.name = "theme-color"; document.head.appendChild(meta); }

  function isDark() { return root.getAttribute("data-theme") === "dark"; }
  function paint() {
    var d = isDark();
    btn.setAttribute("aria-checked", d ? "true" : "false");
    btn.setAttribute("aria-label", d ? "Switch to light theme" : "Switch to dark theme");
    meta.content = d ? "#100f0d" : "#f3eee4";
  }
  function apply(d) {
    if (d) root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
    try { localStorage.setItem("theme", d ? "dark" : "light"); } catch (e) {}
    paint();
  }
  paint();

  btn.addEventListener("click", function () {
    var next = !isDark();
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) { apply(next); return; }
    var r = btn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
    var end = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    var vt = document.startViewTransition(function () { apply(next); });
    vt.ready.then(function () {
      document.documentElement.animate(
        { clipPath: ["circle(0px at " + x + "px " + y + "px)", "circle(" + end + "px at " + x + "px " + y + "px)"] },
        { duration: 850, easing: "cubic-bezier(.22,.8,.2,1)", pseudoElement: "::view-transition-new(root)" }
      );
    }, function () {});
  });
})();
