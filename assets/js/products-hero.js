/* ==========================================================================
   Withermount — products page backdrop
   A Monte Carlo fan behind the page head: the real recent close history for
   2330 TSMC on the left, and 20 geometric Brownian motion paths projected
   forward on the right.

   The inputs are real. Closes come from the TWSE daily report at run time
   (the same exchange endpoint the scanner uses), and both the drift and the
   volatility driving the simulation are estimated from those closes. If the
   fetch fails the last real series we shipped is used instead; the footnote
   is a plain label either way and claims nothing about liveness.

   Decorative: the page reads correctly with this file absent.
   ========================================================================== */

(function () {
  "use strict";

  var STOCK  = "2330";
  var MONTHS = 4;    /* months of daily closes to pull: ~80 observations    */
  var PATHS  = 20;   /* simulated paths                                     */
  var STEPS  = 60;   /* trading days projected forward                      */
  var MIN_OBS = 25;  /* below this the volatility estimate is not worth it  */

  /* Animation phases, in ms. */
  var HIST_MS    = 720;   /* history line drawing in                        */
  var PATH_MS    = 1050;  /* one path drawing out                           */
  var PATH_STEP  = 46;    /* stagger between paths                          */
  var HOLD_MS    = 260;   /* beat between the history landing and the fan   */

  var reduce = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* older browser: treat as no preference */ }

  /* The last real closes we shipped, used only when the live fetch fails.
     2330 TSMC, TWSE daily close, 2026-05-14 to 2026-08-21. */
  var FALLBACK = [
    2270, 2265, 2240, 2205, 2185, 2230, 2255, 2310, 2270, 2300,
    2295, 2355, 2355, 2380, 2425, 2385, 2365, 2295, 2305, 2255,
    2250, 2310, 2375, 2400, 2385, 2410, 2510, 2490, 2390, 2390,
    2340, 2370, 2410, 2505, 2465, 2445, 2460, 2440, 2465, 2415,
    2440, 2420, 2440, 2470, 2290, 2320, 2410, 2400, 2405, 2350,
    2350, 2280, 2200, 2205, 2425, 2370, 2320, 2405, 2365, 2370,
    2380, 2395, 2415, 2435, 2395, 2400, 2380, 2350, 2375, 2410
  ];
  var FALLBACK_END = "2026-08-21";

  /* --- data ------------------------------------------------------------- */

  /* TWSE serves one month per request, keyed by the first of the month. */
  function monthKeys(n) {
    var out = [];
    var d = new Date();
    for (var i = 0; i < n; i++) {
      var y = d.getFullYear();
      var m = d.getMonth() + 1;
      out.push(y + (m < 10 ? "0" + m : "" + m) + "01");
      d.setDate(1);
      d.setMonth(d.getMonth() - 1);
    }
    return out.reverse();
  }

  function parseMonth(json) {
    var rows = (json && json.stat === "OK" && json.data) || [];
    var out = [];
    for (var i = 0; i < rows.length; i++) {
      var row = rows[i];
      /* Column 0 is a Republic of China date, "115/08/21" = 2026-08-21.
         Column 6 is the close, which is "--" on a day with no trade. */
      var close = parseFloat(String(row[6]).replace(/,/g, ""));
      if (!isFinite(close) || close <= 0) { continue; }
      var parts = String(row[0]).split("/");
      if (parts.length !== 3) { continue; }
      out.push({
        date: (parseInt(parts[0], 10) + 1911) + "-" + parts[1] + "-" + parts[2],
        close: close
      });
    }
    return out;
  }

  function loadCloses() {
    if (!window.fetch || !window.Promise) { return Promise.reject(); }

    var jobs = monthKeys(MONTHS).map(function (key) {
      var url = "https://www.twse.com.tw/rwd/zh/afterTrading/STOCK_DAY" +
                "?date=" + key + "&stockNo=" + STOCK + "&response=json";
      return fetch(url, { mode: "cors", credentials: "omit" })
        .then(function (r) { return r.ok ? r.json() : null; })
        .catch(function () { return null; });
    });

    return Promise.all(jobs).then(function (months) {
      var rows = [];
      for (var i = 0; i < months.length; i++) {
        rows = rows.concat(parseMonth(months[i]));
      }
      /* Months arrive oldest-first, but sort anyway rather than trust it. */
      rows.sort(function (a, b) { return a.date < b.date ? -1 : 1; });
      if (rows.length < MIN_OBS) { throw new Error("thin"); }

      var closes = rows.map(function (r) { return r.close; });
      return { closes: closes, end: rows[rows.length - 1].date, live: true };
    });
  }

  /* Drift and volatility per trading day, from log returns. */
  function estimate(closes) {
    var r = [], i;
    for (i = 1; i < closes.length; i++) {
      r.push(Math.log(closes[i] / closes[i - 1]));
    }
    var n = r.length;
    var mu = 0;
    for (i = 0; i < n; i++) { mu += r[i]; }
    mu /= n;
    var v = 0;
    for (i = 0; i < n; i++) { v += (r[i] - mu) * (r[i] - mu); }
    var sigma = Math.sqrt(v / (n - 1));
    return { mu: mu, sigma: sigma, n: n };
  }

  /* Box-Muller: two uniforms in, one standard normal out. */
  function gauss() {
    var u = 1 - Math.random();
    var v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  /* Geometric Brownian motion, one step per trading day:
       S(t+1) = S(t) * exp( (mu - sigma^2 / 2) + sigma * Z )
     mu and sigma are already per-day, so dt is 1 and drops out. */
  function simulate(spot, mu, sigma) {
    var drift = mu - sigma * sigma / 2;
    var paths = [];
    for (var p = 0; p < PATHS; p++) {
      var path = [spot];
      var s = spot;
      for (var t = 0; t < STEPS; t++) {
        s = s * Math.exp(drift + sigma * gauss());
        path.push(s);
      }
      paths.push(path);
    }
    return paths;
  }

  /* --- footnote ---------------------------------------------------------- */

  function renderNote() {
    var el = document.querySelector(".mc-note");
    if (!el) { return; }
    var lang = window.WM_LANG || "en";
    var dict = (window.WM_STRINGS && window.WM_STRINGS[lang]) ||
               (window.WM_STRINGS && window.WM_STRINGS.en) || {};
    if (dict["prod.mcNote"]) { el.textContent = dict["prod.mcNote"]; }
  }

  /* --- canvas ------------------------------------------------------------ */

  function startChart(model) {
    var canvas = document.querySelector(".mc-canvas");
    if (!canvas || !canvas.getContext) { return; }

    var ctx = canvas.getContext("2d");
    var w = 0, h = 0;
    var hist = [], sims = [];       /* pixel coords                          */
    var raf = 0, t0 = null, visible = true;
    var colours = readColours();
    var span = HIST_MS + HOLD_MS + (PATHS - 1) * PATH_STEP + PATH_MS;

    function readColours() {
      var s = getComputedStyle(document.documentElement);
      return {
        hist: s.getPropertyValue("--accent").trim() || "#e0a137",
        up:   s.getPropertyValue("--up").trim()     || "#4e9d72",
        down: s.getPropertyValue("--down").trim()   || "#c2564d"
      };
    }

    /* The history is squeezed into the left of the plot and the fan takes the
       right, so the fan lands in the clear area beside the text rather than
       under it. */
    function layout() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var lo = Infinity, hi = -Infinity, i, j;
      for (i = 0; i < model.closes.length; i++) {
        if (model.closes[i] < lo) { lo = model.closes[i]; }
        if (model.closes[i] > hi) { hi = model.closes[i]; }
      }
      for (i = 0; i < model.paths.length; i++) {
        for (j = 0; j < model.paths[i].length; j++) {
          var v = model.paths[i][j];
          if (v < lo) { lo = v; }
          if (v > hi) { hi = v; }
        }
      }
      var pad = (hi - lo) * 0.08 || 1;
      lo -= pad;
      hi += pad;

      var top = h * 0.10, bot = h * 0.90;
      var pivot = w * 0.48;          /* where history ends and the fan opens */
      function toY(v) { return bot - (v - lo) / (hi - lo) * (bot - top); }

      hist.length = 0;
      var hn = model.closes.length;
      for (i = 0; i < hn; i++) {
        hist.push([i / (hn - 1) * pivot, toY(model.closes[i])]);
      }

      sims.length = 0;
      for (i = 0; i < model.paths.length; i++) {
        var pts = [];
        var pn = model.paths[i].length;
        for (j = 0; j < pn; j++) {
          pts.push([pivot + j / (pn - 1) * (w - pivot), toY(model.paths[i][j])]);
        }
        sims.push({
          pts: pts,
          rising: model.paths[i][pn - 1] >= model.paths[i][0]
        });
      }
    }

    /* Draws the first `frac` of a polyline, cutting the final segment
       part-way so the line grows smoothly instead of one point at a time. */
    function stroke(pts, frac) {
      if (frac <= 0 || pts.length < 2) { return; }
      var last = (pts.length - 1) * Math.min(frac, 1);
      var whole = Math.floor(last);

      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      for (var i = 1; i <= whole; i++) { ctx.lineTo(pts[i][0], pts[i][1]); }
      if (whole < pts.length - 1) {
        var f = last - whole;
        var a = pts[whole], b = pts[whole + 1];
        ctx.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f);
      }
      ctx.stroke();
    }

    function draw(now) {
      if (t0 === null) { t0 = now; }
      var e = reduce ? span : now - t0;

      ctx.clearRect(0, 0, w, h);
      ctx.lineJoin = "round";
      ctx.lineCap = "round";

      /* The history runs under the text column, so it is held well back;
         the fan on the clear right is what carries the picture. */
      ctx.globalAlpha = 0.55;
      ctx.strokeStyle = colours.hist;
      ctx.lineWidth = 1.5;
      stroke(hist, e / HIST_MS);

      for (var i = 0; i < sims.length; i++) {
        var start = HIST_MS + HOLD_MS + i * PATH_STEP;
        var f = (e - start) / PATH_MS;
        if (f <= 0) { continue; }
        var s = sims[i];
        ctx.globalAlpha = 0.5;
        ctx.strokeStyle = s.rising ? colours.up : colours.down;
        ctx.lineWidth = 1.1;
        stroke(s.pts, 1 - Math.pow(1 - Math.min(f, 1), 2));
      }
      ctx.globalAlpha = 1;

      return e >= span;
    }

    function frame(now) {
      var done = draw(now);
      /* The fan is a finished picture, not a loop: once every path is drawn
         there is nothing left to animate, so the loop stops entirely. */
      if (done) { raf = 0; return; }
      raf = requestAnimationFrame(frame);
    }

    function play() {
      if (raf || !visible) { return; }
      raf = requestAnimationFrame(frame);
    }

    layout();

    if (reduce) { draw(0); return; }

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) { play(); }
      }).observe(canvas);
    }

    var timer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        layout();
        /* Re-scaling keeps the same simulated prices — a resize must not
           reroll the paths — and repaints them fully formed. */
        var wasDone = t0 !== null && performance.now() - t0 >= span;
        draw(wasDone || reduce ? (t0 || 0) + span : performance.now());
      }, 140);
    });

    try {
      window.matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", function () {
          colours = readColours();
          draw((t0 || 0) + span);
        });
    } catch (e) { /* no listener support: colours stay as first read */ }

    play();
  }

  /* --- wiring ------------------------------------------------------------ */

  function build(closes, end, live) {
    var st = estimate(closes);
    var spot = closes[closes.length - 1];
    var model = {
      closes: closes.slice(-STEPS),   /* only the recent run is plotted     */
      paths: simulate(spot, st.mu, st.sigma),
      mu: st.mu,
      sigma: st.sigma,
      n: st.n + 1,
      spot: spot,
      end: end,
      live: live
    };

    renderNote();
    /* The footnote carries no data-i18n, because i18n.js assigns textContent
       to every tagged node and would overwrite it. It is re-read from the
       dictionary on the toggle event instead. */
    document.addEventListener("wm:lang", renderNote);
    startChart(model);
  }

  function start() {
    if (!document.querySelector(".mc-canvas")) { return; }
    loadCloses().then(function (d) {
      build(d.closes, d.end, true);
    }).catch(function () {
      build(FALLBACK, FALLBACK_END, false);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
