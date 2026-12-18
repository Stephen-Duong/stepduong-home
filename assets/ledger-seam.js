/* Seam, from the Ledger design system (components/bundle.js): a grid of mono characters that
   dissolves one colour into the next along a ragged, flickering front.
   window.LedgerSeam(element, options) -> { setText, destroy }
   Colours come from the element's CSS --seam-from (top) and --seam-to (bottom).
   options: text, cell (font px), scroll (front follows scroll), flicker (0..1), speed (front drift). */
(function () {
  "use strict";
  function hash(i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); }

  function seam(element, options) {
    var o = Object.assign({
      text: "LEDGER DESIGN SYSTEM · TOKENS · TYPE SCALE · SPACING · COMPONENTS · ",
      cell: 12, scroll: true, flicker: 0.6, speed: 0.35
    }, options || {});

    var canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";
    element.appendChild(canvas);
    var ctx = canvas.getContext("2d");
    var probe = document.createElement("span");
    probe.style.display = "none";
    element.appendChild(probe);

    var w = 0, h = 0, dpr = 1, cols = 0, rows = 0, cw = 7.2, chH = 15;
    var colFrom = "#000", colTo = "#232323", family = "monospace";
    var time = 0, last = 0, raf = 0, progress = 0.5, visible = true, destroyed = false;
    var src = [];
    var reduce = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    function still() { return reduce && reduce.matches; }

    function resolve(v, fallback) {
      probe.style.color = "";
      probe.style.color = "var(" + v + ", " + fallback + ")";
      return getComputedStyle(probe).color;
    }

    function layout() {
      var rect = element.getBoundingClientRect();
      w = Math.max(1, rect.width); h = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
      colFrom = resolve("--seam-from", "#000");
      colTo = resolve("--seam-to", "#232323");
      family = getComputedStyle(element).getPropertyValue("--font-mono").trim() || "ui-monospace, monospace";
      ctx.font = o.cell + "px " + family;
      cw = Math.max(4, ctx.measureText("M").width);
      chH = Math.round(o.cell * 1.25);
      cols = Math.ceil(w / cw) + 1; rows = Math.ceil(h / chH) + 1;
      src = String(o.text).toUpperCase().split("");
      measure(); draw();
    }

    function measure() {
      if (!o.scroll || still()) { progress = 0.5; return; }
      var r = element.getBoundingClientRect(), vh = window.innerHeight || 1;
      progress = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
    }

    function hash2(x, y) { return hash(x * 157.31 + y * 913.7); }

    function front(c) {
      var t = time * o.speed;
      var f = 0.5 + 0.16 * Math.sin(c * 0.045 + 1.3 + t * 0.6) + 0.08 * Math.sin(c * 0.17 + 4.1 - t) + 0.06 * (hash(c + 77) - 0.5);
      return f + (0.5 - progress) * 0.9;
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = colFrom; ctx.fillRect(0, 0, w, h);
      ctx.font = o.cell + "px " + family;
      ctx.textBaseline = "middle"; ctx.textAlign = "left";
      var tick = Math.floor(time * 6), n = src.length || 1;

      ctx.fillStyle = colTo;
      var fronts = [];
      for (var c = 0; c < cols; c++) {
        var fr = Math.round(front(c) * rows);
        fronts.push(fr);
        var y0 = Math.max(0, fr) * chH;
        if (y0 < h) ctx.fillRect(c * cw, y0, cw + 0.5, h - y0);
      }

      for (var r = 0; r < rows; r++) {
        for (var c2 = 0; c2 < cols; c2++) {
          var d = r - fronts[c2];
          var near = Math.exp(-Math.abs(d) / 2.6);
          var jitter = hash2(c2, r);
          var live = hash2(c2 + tick * 0.37, r) < o.flicker * 0.2 ? hash2(c2, r + tick) : jitter;
          var x = c2 * cw, y = r * chH;
          var ch = src[(r * 37 + c2) % n];
          if (ch === " ") continue;
          if (Math.abs(d) <= 2 && live < near * 0.42) {
            ctx.fillStyle = d < 0 ? colTo : colFrom;
            ctx.fillRect(x, y, cw + 0.5, chH);
            ctx.fillStyle = d < 0 ? colFrom : colTo;
            ctx.fillText(ch, x, y + chH / 2);
            continue;
          }
          var p = near * 0.75 + (d > 0 ? 0.05 * Math.exp(-d / 12) : 0);
          if (live < p) {
            ctx.globalAlpha = d < 0 ? 0.9 : 0.55;
            ctx.fillStyle = d < 0 ? colTo : colFrom;
            ctx.fillText(ch, x, y + chH / 2);
            ctx.globalAlpha = 1;
          }
        }
      }
    }

    function frame(now) {
      raf = 0;
      if (destroyed || !visible || still()) return;
      var dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now; time += dt;
      measure(); draw();
      raf = requestAnimationFrame(frame);
    }
    function start() {
      if (raf || destroyed || !visible || still()) { measure(); draw(); return; }
      last = 0; raf = requestAnimationFrame(frame);
    }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

    var ro = window.ResizeObserver ? new ResizeObserver(function () { layout(); }) : null;
    if (ro) ro.observe(element); else window.addEventListener("resize", layout);
    var io = window.IntersectionObserver ? new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      if (visible) start(); else stop();
    }) : null;
    if (io) io.observe(element);
    function onReduce() { if (still()) { stop(); measure(); draw(); } else start(); }
    if (reduce) { if (reduce.addEventListener) reduce.addEventListener("change", onReduce); else reduce.addListener(onReduce); }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (!destroyed) layout(); });

    layout(); start();

    return {
      setText: function (t) { o.text = t; layout(); },
      destroy: function () {
        destroyed = true; stop();
        if (ro) ro.disconnect(); else window.removeEventListener("resize", layout);
        if (io) io.disconnect();
        if (reduce) { if (reduce.removeEventListener) reduce.removeEventListener("change", onReduce); else reduce.removeListener(onReduce); }
        canvas.remove(); probe.remove();
      }
    };
  }
  window.LedgerSeam = seam;
})();
