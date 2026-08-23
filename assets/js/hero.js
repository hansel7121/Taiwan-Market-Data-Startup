/* ==========================================================================
   Withermount — home hero
   Two independent pieces, both decorative and both no-ops when the visitor
   has asked for reduced motion:

     1. the headline split, which wraps every word (every character, in
        Chinese) in its own span so they can be staggered in;
     2. the tick grid, a canvas field of cells behind the hero that lights
        a few at a time in bid green, ask red and accent amber.

   The page reads correctly with this file absent. Nothing here is required
   for content, layout or the language toggle.
   ========================================================================== */

(function () {
  "use strict";

  var reduce = false;
  try {
    reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) { /* older browser: treat as no preference */ }

  /* --- 1. headline ------------------------------------------------------
     i18n.js assigns textContent on every language toggle, which drops the
     spans this adds. So it re-runs on the wm:lang event i18n.js fires at
     the end of each apply(), rather than splitting once at load.         */

  var STEP = 38;     /* ms between neighbouring words                      */
  var BASE = 140;    /* ms before the first word moves                     */
  var MAX_STEPS = 16; /* a long Chinese line must not take three seconds   */

  function splitLine(el, lang, from) {
    var text = el.textContent;
    /* Chinese has no spaces, so a whitespace split yields one giant token
       and no stagger at all. Every CJK character is its own unit instead. */
    var parts = lang.indexOf("zh") === 0
      ? Array.prototype.slice.call(text)
      : text.split(/(\s+)/);

    var frag = document.createDocumentFragment();
    var n = from;

    for (var i = 0; i < parts.length; i++) {
      var part = parts[i];
      if (!part) { continue; }
      if (/^\s+$/.test(part)) {
        /* Kept as a bare text node so normal line breaking still works. */
        frag.appendChild(document.createTextNode(part));
        continue;
      }
      var span = document.createElement("span");
      span.className = "w";
      span.textContent = part;
      span.style.animationDelay = (BASE + Math.min(n, MAX_STEPS) * STEP) + "ms";
      frag.appendChild(span);
      n++;
    }

    el.textContent = "";
    el.appendChild(frag);
    return n;
  }

  function splitHeadline() {
    var h1 = document.querySelector(".hero-h1");
    if (!h1) { return; }

    var lines = h1.querySelectorAll(".h1-line");
    if (!lines.length) { return; }

    if (reduce) { h1.classList.add("is-ready"); return; }

    var lang = document.documentElement.getAttribute("lang") || "en";
    var n = 0;
    for (var i = 0; i < lines.length; i++) {
      n = splitLine(lines[i], lang, n);
    }
    h1.classList.add("is-ready");
  }

  /* --- 2. tick grid -----------------------------------------------------
     A field of cells in two clusters, drawn with a frayed edge: whether a
     cell exists is a hash of its own coordinates, tested against a density
     that falls off toward the cluster edge. The hash keeps the field
     identical across resizes, so it does not reshuffle as the window moves.
     Live cells are a small pool that fades up, holds and fades out, then
     respawns somewhere else in the field.                                 */

  var PITCH = 12;   /* cell-to-cell distance in CSS px                     */
  var CELL  = 8;    /* drawn square                                        */
  var LIVE  = 22;   /* cells lit at any one time                           */
  var FRAY  = 15;   /* px band either side of the coast that breaks up     */

  /* Assembly intro. Cells fly in along one of SECTORS fixed bearings —
     which one is decided by where the cell sits relative to the island's
     centroid, so each arrives from its own side and the island closes
     inward from every angle at once rather than sliding in as a block. */
  var SECTORS = 6;    /* distinct bearings cells arrive from               */
  var FLY     = 880;  /* ms for one cell to travel in                      */
  var SPREAD  = 620;  /* ms between the first cell landing and the last    */
  var HOLD    = 420;  /* dark beat between the island forming and the lights */

  /* Taiwan, coast traced clockwise from the north cape as lon/lat pairs.
     Deliberately coarse: at this cell size anything finer than a few km is
     below one square anyway, and a shorter ring keeps the per-cell distance
     test cheap. Offshore islands are added separately in density(). */
  var COAST = [
    121.53, 25.30,  121.75, 25.16,  121.93, 25.01,  121.86, 24.85,
    121.83, 24.70,  121.87, 24.60,  121.79, 24.40,  121.68, 24.15,
    121.62, 24.00,  121.55, 23.85,  121.47, 23.60,  121.40, 23.40,
    121.34, 23.20,  121.26, 23.02,  121.18, 22.85,  121.08, 22.70,
    120.98, 22.55,  120.90, 22.35,  120.86, 22.15,  120.87, 21.92,
    120.78, 21.93,  120.72, 22.06,  120.66, 22.28,  120.55, 22.45,
    120.40, 22.55,  120.28, 22.62,  120.20, 22.85,  120.12, 23.08,
    120.05, 23.30,  120.08, 23.55,  120.14, 23.78,  120.24, 24.02,
    120.40, 24.20,  120.55, 24.35,  120.68, 24.55,  120.85, 24.72,
    121.00, 24.90,  121.12, 25.02,  121.25, 25.13,  121.38, 25.25
  ];

  /* Green Island and Orchid Island, as [lon, lat, radius in px]. They sit
     just off the east coast and read as the same ragged spill the coastline
     already has, rather than as obvious dots. */
  var ISLETS = [[121.49, 22.66, 11], [121.53, 22.05, 12]];

  function hash(x, y) {
    var h = x * 374761393 + y * 668265263;
    h = (h ^ (h >> 13)) * 1274126177;
    return ((h ^ (h >> 16)) >>> 0) / 4294967296;
  }

  function readColours() {
    var s = getComputedStyle(document.documentElement);
    return {
      base: s.getPropertyValue("--grid-cell").trim() || "#222a31",
      live: [
        s.getPropertyValue("--accent").trim() || "#e0a137",
        s.getPropertyValue("--up").trim()     || "#4e9d72",
        s.getPropertyValue("--down").trim()   || "#c2564d"
      ]
    };
  }

  function startGrid() {
    var canvas = document.querySelector(".hero-grid");
    if (!canvas || !canvas.getContext) { return; }

    var ctx = canvas.getContext("2d");
    var colours = readColours();
    var cols = 0, rows = 0, w = 0, h = 0;
    var field = [];   /* cells that exist, as [col, row]                   */
    var live = [];
    var raf = 0, visible = true;
    var t0 = null;            /* first painted frame; starts the intro     */
    var span = 0;             /* ms from first cell moving to last landing */
    var skipIntro = reduce;   /* reduced motion gets the formed island     */
    var lit = reduce;         /* reduced motion keeps its parked lights    */

    var poly = [];    /* coast projected into canvas px, as [x, y]         */
    var islets = [];  /* [x, y, radius] in canvas px                       */

    /* Longitude degrees are shorter than latitude degrees, by cos(latitude).
       Skipping that correction stretches the island visibly wide, so the
       lon axis is scaled by the cosine of the mid-latitude before fitting. */
    function project() {
      var lonMin = Infinity, lonMax = -Infinity;
      var latMin = Infinity, latMax = -Infinity;
      var i;
      for (i = 0; i < COAST.length; i += 2) {
        if (COAST[i]     < lonMin) { lonMin = COAST[i]; }
        if (COAST[i]     > lonMax) { lonMax = COAST[i]; }
        if (COAST[i + 1] < latMin) { latMin = COAST[i + 1]; }
        if (COAST[i + 1] > latMax) { latMax = COAST[i + 1]; }
      }
      var cosLat = Math.cos((latMin + latMax) / 2 * Math.PI / 180);
      var spanX = (lonMax - lonMin) * cosLat;
      var spanY = latMax - latMin;

      var islandH = h * 0.88;
      var islandW = islandH * (spanX / spanY);
      /* Never let the island grow into the text column: at narrow widths it
         is scaled down rather than allowed to cross over. */
      var maxW = w * 0.36;
      if (islandW > maxW) {
        islandH *= maxW / islandW;
        islandW = maxW;
      }
      var scale = islandH / spanY;
      var originX = Math.min(w * 0.80, w - islandW / 2 - 14) - islandW / 2;
      var originY = (h - islandH) / 2;

      function toX(lon) { return originX + (lon - lonMin) * cosLat * scale; }
      function toY(lat) { return originY + (latMax - lat) * scale; }

      poly.length = 0;
      for (i = 0; i < COAST.length; i += 2) {
        poly.push([toX(COAST[i]), toY(COAST[i + 1])]);
      }
      islets.length = 0;
      for (i = 0; i < ISLETS.length; i++) {
        islets.push([toX(ISLETS[i][0]), toY(ISLETS[i][1]), ISLETS[i][2]]);
      }
    }

    function inPoly(x, y) {
      var hit = false;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var yi = poly[i][1], yj = poly[j][1];
        if ((yi > y) !== (yj > y)) {
          var xa = poly[i][0] + (y - yi) / (yj - yi) * (poly[j][0] - poly[i][0]);
          if (x < xa) { hit = !hit; }
        }
      }
      return hit;
    }

    function edgeDist(x, y) {
      var best = Infinity;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var ax = poly[j][0], ay = poly[j][1];
        var vx = poly[i][0] - ax, vy = poly[i][1] - ay;
        var len = vx * vx + vy * vy;
        var t = len ? ((x - ax) * vx + (y - ay) * vy) / len : 0;
        t = t < 0 ? 0 : (t > 1 ? 1 : t);
        var dx = x - (ax + t * vx), dy = y - (ay + t * vy);
        var d = dx * dx + dy * dy;
        if (d < best) { best = d; }
      }
      return Math.sqrt(best);
    }

    /* Solid inland, thinning to roughly a third of the cells at the coast,
       then spilling a little way out to sea before stopping. The two curves
       meet at the same value on the shoreline, so there is no visible step
       along the edge — just a coast that frays. */
    function density(px, py) {
      var d = edgeDist(px, py);
      var p = inPoly(px, py)
        ? Math.min(1, 0.32 + 0.68 * (d / FRAY))
        : 0.32 * Math.max(0, 1 - d / FRAY);

      for (var i = 0; i < islets.length; i++) {
        var ix = px - islets[i][0], iy = py - islets[i][1];
        var r = Math.sqrt(ix * ix + iy * iy) / islets[i][2];
        if (r < 1) { p = Math.max(p, 0.85 * (1 - r * r)); }
      }
      return p;
    }

    function build() {
      var rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.round(rect.width));
      h = Math.max(1, Math.round(rect.height));

      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width  = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cols = Math.ceil(w / PITCH);
      rows = Math.ceil(h / PITCH);
      project();

      /* Only the band around the island is worth testing; the rest of the
         hero is empty and the point-in-polygon test is the expensive part. */
      field.length = 0;
      for (var cy = 0; cy < rows; cy++) {
        for (var cx = 0; cx < cols; cx++) {
          var px = cx * PITCH + CELL / 2;
          var py = cy * PITCH + CELL / 2;
          if (hash(cx, cy) < density(px, py)) {
            field.push({ x: cx * PITCH, y: cy * PITCH, cx: cx, cy: cy, ox: 0, oy: 0, delay: 0 });
          }
        }
      }

      layout();

      live.length = 0;
      for (var i = 0; i < LIVE && i < field.length; i++) { live.push(spawn(0)); }
    }

    /* Gives every cell the point it flies in from and the moment it starts.
       Cells near the centroid land first and the coast arrives last, so the
       island reads as growing outward to its own edges. */
    function layout() {
      var i, cell;
      if (!field.length) { span = 0; return; }

      var mx = 0, my = 0;
      for (i = 0; i < field.length; i++) { mx += field[i].x; my += field[i].y; }
      mx /= field.length;
      my /= field.length;

      var reach = Math.sqrt(w * w + h * h);
      var far = 1;
      for (i = 0; i < field.length; i++) {
        cell = field[i];
        var dx = cell.x - mx, dy = cell.y - my;
        var d = Math.sqrt(dx * dx + dy * dy);
        if (d > far) { far = d; }
      }

      var maxDelay = 0;
      for (i = 0; i < field.length; i++) {
        cell = field[i];
        var ax = cell.x - mx, ay = cell.y - my;
        var dist = Math.sqrt(ax * ax + ay * ay);
        var angle = Math.atan2(ay, ax);

        /* Quantise the bearing, then fly in along the middle of that sector
           so the cells form a handful of clean streams, not a fog. */
        var sector = Math.floor((angle + Math.PI) / (2 * Math.PI) * SECTORS) % SECTORS;
        var bearing = -Math.PI + (sector + 0.5) * (2 * Math.PI / SECTORS);
        var jitter = hash(cell.cx + 91, cell.cy + 17);
        var travel = reach * (0.62 + jitter * 0.42);

        cell.ox = cell.x + Math.cos(bearing) * travel;
        cell.oy = cell.y + Math.sin(bearing) * travel;
        cell.delay = sector * 70 + (dist / far) * SPREAD + jitter * 90;
        if (cell.delay > maxDelay) { maxDelay = cell.delay; }
      }
      span = maxDelay + FLY;
    }

    function spawn(now, spread) {
      var pick = field[(Math.random() * field.length) | 0];
      return {
        x: pick ? pick.x : 0,
        y: pick ? pick.y : 0,
        colour: colours.live[(Math.random() * colours.live.length) | 0],
        start: now + Math.random() * (spread === undefined ? 2600 : spread),
        life: 1400 + Math.random() * 2200
      };
    }

    /* Rebuilds the whole live pool against a given moment. The pool is seeded
       once at build time, but those clocks run from then on — by the time the
       island has finished assembling they are already part-way through their
       cycle, so the first lights would snap on the instant it lands. Re-seeding
       at the hand-off gives the deliberate pause instead. */
    function seedLive(now, hold, spread) {
      for (var j = 0; j < live.length; j++) {
        live[j] = spawn(now + hold, spread);
      }
    }

    function draw(now) {
      /* The clock starts on the first painted frame, not on script run, so a
         hero that is scrolled past or backgrounded still gets its intro when
         it first comes into view rather than having played to no one. */
      if (t0 === null) { t0 = now; }
      var elapsed = now - t0;
      var arriving = !skipIntro && elapsed < span;

      ctx.clearRect(0, 0, w, h);
      ctx.fillStyle = colours.base;
      ctx.globalAlpha = 1;

      var i, cell;
      if (arriving) {
        for (i = 0; i < field.length; i++) {
          cell = field[i];
          var t = (elapsed - cell.delay) / FLY;
          if (t <= 0) { continue; }
          if (t >= 1) {
            ctx.globalAlpha = 1;
            ctx.fillRect(cell.x, cell.y, CELL, CELL);
            continue;
          }
          var e = 1 - Math.pow(1 - t, 3);             /* ease out cubic     */
          var size = CELL * (0.45 + 0.55 * e);
          var inset = (CELL - size) / 2;
          ctx.globalAlpha = e;
          ctx.fillRect(
            cell.ox + (cell.x - cell.ox) * e + inset,
            cell.oy + (cell.y - cell.oy) * e + inset,
            size, size
          );
        }
        ctx.globalAlpha = 1;
        /* Nothing lights up until the island has finished forming. */
        return;
      }

      /* First frame after the last cell lands: hold the formed island dark
         for a beat, then start the lights. */
      if (!lit) {
        lit = true;
        seedLive(now, HOLD, 900);
      }

      for (i = 0; i < field.length; i++) {
        ctx.fillRect(field[i].x, field[i].y, CELL, CELL);
      }

      for (var j = 0; j < live.length; j++) {
        var c = live[j];
        var lt = (now - c.start) / c.life;
        if (lt < 0) { continue; }
        if (lt > 1) { live[j] = spawn(now); continue; }
        /* fade up, hold, fade out */
        ctx.globalAlpha = Math.sin(lt * Math.PI);
        ctx.fillStyle = c.colour;
        ctx.fillRect(c.x, c.y, CELL, CELL);
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = colours.base;
    }

    function frame(now) {
      draw(now);
      raf = requestAnimationFrame(frame);
    }

    function play() {
      if (raf || reduce || !visible) { return; }
      raf = requestAnimationFrame(frame);
    }

    function pause() {
      if (raf) { cancelAnimationFrame(raf); raf = 0; }
    }

    build();

    if (reduce) {
      /* Static field: the texture is worth keeping, the motion is not. Every
         live cell is parked at its midpoint so the colour is still there —
         drawing at t=0 would leave them all unstarted and the field grey. */
      for (var k = 0; k < live.length; k++) {
        live[k].start = -live[k].life / 2;
      }
      draw(0);
      return;
    }

    /* Off-screen or backgrounded, there is nothing to animate for. */
    if (window.IntersectionObserver) {
      new IntersectionObserver(function (entries) {
        visible = entries[0].isIntersecting;
        if (visible) { play(); } else { pause(); }
      }).observe(canvas);
    }
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { pause(); } else { play(); }
    });

    var resizeTimer = 0;
    window.addEventListener("resize", function () {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        build();
        var now = performance.now();
        if (lit) { seedLive(now, 0, 1800); }
        draw(now);
      }, 120);
    });

    /* Light and dark use different cell colours, so a scheme flip has to
       re-read the tokens rather than keep painting the dark ones. */
    try {
      window.matchMedia("(prefers-color-scheme: dark)")
        .addEventListener("change", function () { colours = readColours(); });
    } catch (e) { /* no listener support: colours stay as first read */ }

    play();
  }

  function start() {
    splitHeadline();
    startGrid();
  }

  document.addEventListener("wm:lang", splitHeadline);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
