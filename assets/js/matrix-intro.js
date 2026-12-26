/* ============================================================
   matrix-intro.js — Matrix opening for SL—26 portfolio
   Sequence: code rain -> "Wake up, Neo..." -> "The portfolio
   has you." -> WELCOME TO THE / MATRIX formed slowly from
   falling ASCII glyphs -> hero reveal.
   No dependencies. Canvas 2D. ~30fps cap. First load only.
   Usage: MatrixIntro.start({ onDone: revealHero });
   ============================================================ */
(function () {
  "use strict";

  var GROUND = "#050807", PHOS = "#3DFF7A",
      PALE = "#c9ffe0", OFFWHITE = "#f2fff6";
  var GLYPHS = "アイウエオカキクケコサシスセソタチツテトナニヌネノ" +
               "0123456789ABCDEF<>/\\|=+*SL26";
  var LINE1 = "Wake up, Neo...", LINE2 = "The portfolio has you.";

  function clamp01(v) { return Math.max(0, Math.min(1, v)); }

  function start(opts) {
    opts = opts || {};
    var onDone = opts.onDone || function () {};
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ---------- overlay DOM ---------- */
    var overlay = document.createElement("div");
    overlay.id = "matrix-intro";
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<canvas id="mi-rain"></canvas>' +
      '<div id="mi-stage">' +
        '<div class="mi-line" id="mi-line1"></div>' +
        '<div class="mi-line" id="mi-line2"></div>' +
        '<div id="mi-welcome">W E L C O M E&nbsp;&nbsp;&nbsp;T O&nbsp;&nbsp;&nbsp;T H E</div>' +
        '<div id="mi-meta">SL—26 · SOLAPUR · 17.68°N 75.91°E</div>' +
      '</div>' +
      '<button id="mi-skip" type="button">Skip intro</button>';
    document.body.appendChild(overlay);
    document.body.style.overflow = "hidden";

    var canvas = overlay.querySelector("#mi-rain");
    var ctx = canvas.getContext("2d");
    var line1El = overlay.querySelector("#mi-line1");
    var line2El = overlay.querySelector("#mi-line2");
    var welcomeEl = overlay.querySelector("#mi-welcome");
    var metaEl = overlay.querySelector("#mi-meta");
    var skipBtn = overlay.querySelector("#mi-skip");

    var W, H, cols, drops, speeds, fontSize;
    var cells = [];               // MATRIX glyph cells
    var rainAlpha = 1, rainTarget = 1;
    var raf = null, last = 0, timers = [], finished = false;
    var matrixStart = null;       // timestamp formation begins

    function glyph() { return GLYPHS[(Math.random() * GLYPHS.length) | 0]; }

    /* ---------- MATRIX mask: which grid cells form the letters ---------- */
    function buildCells() {
      cells = [];
      var off = document.createElement("canvas");
      off.width = W; off.height = H;
      var octx = off.getContext("2d");
      var size = Math.min(W * 0.16, 190);
      octx.font = "800 " + size + "px Archivo, 'Helvetica Neue', Arial, sans-serif";
      octx.textAlign = "center"; octx.textBaseline = "middle";
      octx.fillStyle = "#fff";
      // letterspacing via manual draw
      var word = "MATRIX", spacing = size * 0.16, widths = [], total = 0, i, ch;
      for (i = 0; i < word.length; i++) {
        widths.push(octx.measureText(word[i]).width);
        total += widths[i];
      }
      total += spacing * (word.length - 1);
      var x = (W - total) / 2;
      for (i = 0; i < word.length; i++) {
        ch = word[i];
        octx.fillText(ch, x + widths[i] / 2, H / 2 + size * 0.06);
        x += widths[i] + spacing;
      }
      var img = octx.getImageData(0, 0, W, H).data;
      var CELL = W < 640 ? 9 : 11;
      for (var gy = 0; gy < H - CELL; gy += CELL) {
        for (var gx = 0; gx < W - CELL; gx += CELL) {
          var idx = ((gy + CELL / 2 | 0) * W + (gx + CELL / 2 | 0)) * 4;
          if (img[idx + 3] > 90) {
            cells.push({
              x: gx, y: gy,
              delay: (gy / H) * 1.4 + Math.random() * 1.2, // top first, slow
              glyph: glyph()
            });
          }
        }
      }
    }

    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      fontSize = W < 640 ? 13 : 16;
      cols = Math.floor(W / fontSize);
      drops = []; speeds = [];
      for (var i = 0; i < cols; i++) {
        drops.push(Math.random() * -60);
        speeds.push(0.35 + Math.random() * 0.9);
      }
      ctx.fillStyle = GROUND; ctx.fillRect(0, 0, W, H);
      buildCells();
    }
    window.addEventListener("resize", resize);
    resize();

    /* ---------- render loop ---------- */
    function frame(t) {
      if (finished) return;
      raf = requestAnimationFrame(frame);
      if (t - last < 33) return;               // ~30fps: kind to i3/4GB
      last = t;
      rainAlpha += (rainTarget - rainAlpha) * 0.02;

      ctx.fillStyle = "rgba(5,8,7," + (0.16 + (1 - rainAlpha) * 0.2) + ")";
      ctx.fillRect(0, 0, W, H);
      ctx.font = fontSize + "px 'IBM Plex Mono', monospace";
      ctx.textBaseline = "top";

      // background rain
      for (var i = 0; i < cols; i++) {
        var x = i * fontSize, y = drops[i] * fontSize;
        if (y > -fontSize && y < H + fontSize) {
          ctx.fillStyle = "rgba(61,255,122," + 0.75 * rainAlpha + ")";
          ctx.fillText(glyph(), x, y - fontSize);
          ctx.fillStyle = "rgba(220,255,235," + 0.95 * rainAlpha + ")";
          ctx.fillText(glyph(), x, y);
        }
        if (y > H && Math.random() > 0.976) drops[i] = Math.random() * -20;
        drops[i] += speeds[i];
      }

      // MATRIX formation from falling ASCII
      if (matrixStart !== null) {
        var ft = (t - matrixStart) / 1000;
        ctx.font = fontSize + "px 'IBM Plex Mono', monospace";
        for (var c = 0; c < cells.length; c++) {
          var cell = cells[c];
          var p = clamp01((ft - cell.delay) / 1.1);   // slow settle
          if (p <= 0) continue;
          var fall = (1 - p) * (1 - p) * 260;        // falls, easing out
          var yy = cell.y - fall;
          if (yy < -fontSize) continue;
          if (Math.random() < 0.06) cell.glyph = glyph(); // keep mutating
          if (p < 1) {
            ctx.fillStyle = "rgba(61,255,122," + 0.55 * (1 - p) + ")";
            ctx.fillText(glyph(), cell.x, yy - fontSize);
          }
          ctx.fillStyle = p > 0.92 ? OFFWHITE : PHOS;
          ctx.globalAlpha = 0.35 + 0.65 * p;
          ctx.fillText(cell.glyph, cell.x, yy);
          ctx.globalAlpha = 1;
        }
      }
    }

    /* ---------- sequencing ---------- */
    function after(ms, fn) { timers.push(setTimeout(fn, ms)); }
    function typeInto(el, text, speed, done) {
      var i = 0;
      el.innerHTML = '<span class="mi-cursor"></span>';
      var cursor = el.firstChild;
      (function step() {
        if (finished) return;
        if (i < text.length) {
          cursor.insertAdjacentText("beforebegin", text[i++]);
          timers.push(setTimeout(step, speed + Math.random() * 55));
        } else {
          timers.push(setTimeout(function () {
            cursor.remove(); if (done) done();
          }, 420));
        }
      })();
    }

    function finish() {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      overlay.style.transition = "opacity .6s ease";
      overlay.style.opacity = "0";
      document.body.style.overflow = "";
      setTimeout(function () { overlay.remove(); }, 650);
      try { sessionStorage.setItem("mi-seen", "1"); } catch (e) {}
      onDone();
    }

    skipBtn.addEventListener("click", finish);
    document.addEventListener("keydown", function esc(e) {
      if (e.key === "Escape") { finish(); document.removeEventListener("keydown", esc); }
    });

    if (reduced) {
      // static poster: lines + welcome, no animation, brief hold
      line1El.textContent = LINE1;
      line2El.textContent = LINE2;
      welcomeEl.style.opacity = "1";
      metaEl.style.opacity = "1";
      rainAlpha = rainTarget = 0.25;
      raf = requestAnimationFrame(frame);
      after(1600, finish);
      return;
    }

    raf = requestAnimationFrame(frame);
    after(900, function () {
      typeInto(line1El, LINE1, 68, function () {
        after(500, function () {
          typeInto(line2El, LINE2, 58, function () {
            after(650, function () {
              line1El.style.opacity = line2El.style.opacity = "0";
              rainTarget = 0.35;
              welcomeEl.style.opacity = "1";       // slow CSS fade
              matrixStart = performance.now();     // glyphs begin falling
              after(4300, function () { metaEl.style.opacity = "1"; });
              after(5600, finish);                 // hero reveals
            });
          });
        });
      });
    });
  }

  window.MatrixIntro = {
    start: start,
    /* true only on first load of the session */
    shouldRun: function () {
      try { return !sessionStorage.getItem("mi-seen"); }
      catch (e) { return true; }
    }
  };
})();
