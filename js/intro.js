/* Opening sequence controller ("The Aperture").
   The <head> script decides whether it plays (once per session, never with reduced motion).
   Timeline: letters rise (0.1s) -> the O of WORLD is drawn as a ring (0.85s) -> the ring opens like an iris
   (2.05s) and the homepage is revealed through it. Skip / Esc / Enter-less: opens the iris faster. */
(function () {
  "use strict";
  var root = document.documentElement;
  var el = document.getElementById("opener");
  if (!el) return;
  if (!root.classList.contains("intro-show")) { if (el.parentNode) el.parentNode.removeChild(el); return; }

  var skip = document.getElementById("introSkip");
  var ring = document.getElementById("openerRing");
  var stage = document.getElementById("openerStage");
  var left = false, started = false, timer = null, raf = 0;
  var scrollKeys = { " ": 1, ArrowUp: 1, ArrowDown: 1, PageUp: 1, PageDown: 1, Home: 1, End: 1 };

  function stop(e) { e.preventDefault(); }
  function onKey(e) {
    if (e.key === "Escape") { leave(true); return; }
    if (document.activeElement === skip) return;
    if (scrollKeys[e.key]) e.preventDefault();
  }
  function ease(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function finish() {
    cancelAnimationFrame(raf);
    root.classList.remove("intro-show", "intro-hold");
    if (el.parentNode) el.parentNode.removeChild(el);
  }

  function leave(fast) {
    if (left) return;
    left = true;
    clearTimeout(timer);
    el.removeEventListener("wheel", stop);
    el.removeEventListener("touchmove", stop);
    document.removeEventListener("keydown", onKey);
    el.classList.add("is-leaving");

    /* iris geometry: centre and inner radius of the drawn ring, radius needed to cover the farthest corner */
    var w = window.innerWidth, h = window.innerHeight, cx = w / 2, cy = h / 2, r0 = 0;
    if (ring) {
      var b = ring.getBoundingClientRect();
      if (b.width > 0) { cx = b.left + b.width / 2; cy = b.top + b.height / 2; r0 = b.width * .43; }
    }
    var R = Math.max(Math.hypot(cx, cy), Math.hypot(w - cx, cy), Math.hypot(cx, h - cy), Math.hypot(w - cx, h - cy)) + 40;
    var dur = fast ? 600 : 1050, lead = fast ? 0 : 140, t0 = performance.now() + lead, released = false;
    el.classList.add("pre");   // the Photoshop icon bursts outward just before the iris opens
    el.style.setProperty("--cx", cx + "px");
    el.style.setProperty("--cy", cy + "px");
    if (stage) stage.style.transformOrigin = cx + "px " + cy + "px";

    function frame(now) {
      var t = Math.max(0, Math.min(1, (now - t0) / dur));
      var a = ease(t), b2 = ease(Math.max(0, (t - .14) / .86));
      el.style.setProperty("--r1", (r0 + (R - r0) * a).toFixed(1) + "px");
      el.style.setProperty("--r2", (r0 * .85 + (R - r0 * .85) * b2).toFixed(1) + "px");
      if (stage) stage.style.transform = "scale(" + (1 + .12 * a).toFixed(4) + ")";
      /* hero entrance starts while the iris is still opening, so the two scenes overlap */
      if (!released && (fast || t > .25)) { released = true; root.classList.remove("intro-hold"); }
      if (t < 1) raf = requestAnimationFrame(frame); else finish();
    }
    raf = requestAnimationFrame(frame);
    setTimeout(finish, dur + 900);   // failsafe if rAF is throttled
  }

  function run() {
    if (started || left) return;
    started = true;
    el.classList.add("run");
    timer = setTimeout(function () { leave(false); }, 2100);
  }

  el.addEventListener("wheel", stop, { passive: false });
  el.addEventListener("touchmove", stop, { passive: false });
  document.addEventListener("keydown", onKey);
  if (skip) skip.addEventListener("click", function () { leave(true); });

  setTimeout(run, 450);
  if (document.fonts && document.fonts.load) { document.fonts.load('700 48px "Space Grotesk"').then(run, run); } else { run(); }
})();
