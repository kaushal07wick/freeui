(() => {
  const IST_OFFSET_MIN = 330; // UTC+5:30
  const HOUR = 3600000;
  let nightCache = { until: 0, night: false };
  const isNight = () => {
    const now = Date.now();
    if (now < nightCache.until) return nightCache.night;
    const istMin = (Math.floor(now / 60000) + IST_OFFSET_MIN) % 1440;
    const night = istMin < 360 || istMin >= 1080;
    const nextSwitchMin =
      istMin < 360
        ? 360 - istMin
        : istMin < 1080
          ? 1080 - istMin
          : 1440 - istMin + 360;
    nightCache = {
      until: now + Math.min(HOUR, nextSwitchMin * 60000 - (now % 60000)),
      night,
    };
    return night;
  };
  const RIDGE_T = 3; // ridges are frozen at this moment of the original drift

  function createFooterScene(canvas, scene, wordmark, reduced) {
    var cv = canvas,
      ctx = cv.getContext("2d");
    if (!ctx) return;
    var W = 0,
      H = 0,
      DPR = 1,
      cols = 0,
      rows = 0,
      CW = 7.2,
      CH = 12,
      BG = "#181819";
    var mask = null,
      stars = [];
    var QA = [];
    for (var i = 0; i <= 20; i++) QA.push("rgba(224,98,42," + i / 20 + ")");
    var QW = [];
    for (i = 0; i <= 20; i++) QW.push("rgba(255,255,255," + i / 20 + ")");
    var QC = [];
    for (i = 0; i <= 20; i++) QC.push("rgba(241,235,224," + i / 20 + ")");
    function hash(a, b, c) {
      var n = Math.sin(a * 127.1 + b * 311.7 + (c || 0) * 74.7) * 43758.5453;
      return n - Math.floor(n);
    }
    function q(a) {
      return Math.max(0, Math.min(20, Math.round(a * 20)));
    }

    /* ---------- ridges (front to back) ---------- */
    var RZ = [
      {
        base: 0.87,
        A: [13, 7],
        f: [0.0062, 0.017],
        s: [0.3, -0.45],
        ph: [0, 1.7],
        a: 1,
        fill: 1,
        ps: 3,
        bx: 0.2,
        v: 36,
      },
      {
        base: 0.76,
        A: [18, 8],
        f: [0.0052, 0.014],
        s: [-0.22, 0.36],
        ph: [2, 0.5],
        a: 0.72,
        fill: 0.75,
        ps: 2.2,
        bx: 0.62,
        v: 24,
      },
      {
        base: 0.65,
        A: [23, 9],
        f: [0.0044, 0.012],
        s: [0.16, -0.28],
        ph: [4, 2.4],
        a: 0.52,
        fill: 0.55,
        ps: 1.5,
        bx: 0.38,
        v: 16,
      },
      {
        base: 0.55,
        A: [28, 10],
        f: [0.0038, 0.01],
        s: [-0.12, 0.2],
        ph: [1, 3.3],
        a: 0.38,
        fill: 0.4,
      },
    ];
    function ridgeY(i, x) {
      var z = RZ[i],
        t = RIDGE_T;
      return (
        H * z.base +
        z.A[0] * Math.sin(x * z.f[0] + t * z.s[0] + z.ph[0]) +
        z.A[1] * Math.sin(x * z.f[1] + t * z.s[1] + z.ph[1])
      );
    }

    /* ---------- ghost wordmark mask ---------- */
    function buildMask() {
      var mw = cols * 2,
        mh = rows * 2,
        oc = document.createElement("canvas");
      oc.width = mw;
      oc.height = mh;
      var o = oc.getContext("2d");
      o.fillStyle = "#000";
      o.textBaseline = "alphabetic";
      o.textAlign = "left";
      o.font = '700 100px "Space Mono", monospace';
      var w100 = o.measureText(wordmark).width || 600;
      var target = mw * 0.6,
        fp = (100 * target) / w100;
      o.font = "700 " + fp + 'px "Space Mono", monospace';
      o.fillText(wordmark, mw * 0.07, mh * 0.62);
      var d = o.getImageData(0, 0, mw, mh).data;
      mask = new Float32Array(cols * rows);
      for (var r = 0; r < rows; r++)
        for (var c = 0; c < cols; c++) {
          var s = 0;
          for (var dy = 0; dy < 2; dy++)
            for (var dx = 0; dx < 2; dx++)
              s += d[((r * 2 + dy) * mw + (c * 2 + dx)) * 4 + 3];
          mask[r * cols + c] = s / (4 * 255);
        }
    }
    function buildStars() {
      stars = [];
      for (var k = 0; k < 90; k++)
        stars.push({
          c: Math.floor(hash(k, 1) * cols),
          r: Math.floor(hash(k, 2) * rows * 0.5),
          ph: hash(k, 3) * 6.28,
          ch: ".+*'"[Math.floor(hash(k, 4) * 4)],
        });
    }
    function size() {
      var r = scene.getBoundingClientRect();
      W = r.width;
      H = r.height;
      DPR = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(W * DPR);
      cv.height = Math.round(H * DPR);
      CW = W < 600 ? 6 : 7.2;
      CH = W < 600 ? 10 : 12;
      cols = Math.ceil(W / CW);
      rows = Math.ceil(H / CH);
      if (W <= 0 || H <= 0) {
        mask = null;
        return;
      }
      buildMask();
      buildStars();
    }

    const bugColors = {
      k: "#fff",
      o: "#ea580c",
      B: "#8b5a2b",
      n: "#3f3f46",
      l: "#9cc9ff",
      s: "#ffffff35",
    };
    function walk(t) {
      const range = Math.max(1, W - 28),
        cycle = (80 + t * 45) % (range * 2);
      const x = cycle <= range ? cycle : range * 2 - cycle,
        facing = cycle <= range ? 1 : -1;
      const frame = Math.floor(t / 0.3) % 8;
      const eyes = frame === 6 ? "..ooooooooonnl" : "..oookoookonnl";
      const rows = [
        "..............",
        "....kk..kk....",
        ".....k..k.....",
        "...oooooooonnl",
        eyes,
        "..oooooooooo..",
        "...oooooooo...",
        frame % 2 ? "...k..k..k..k." : "..k..k..k..k..",
        frame % 2 ? "..BB.BB.BB.BB." : ".BB.BB.BB.BB..",
        "...ssssssss...",
      ];
      ctx.save();
      ctx.translate(
        Math.round(x) + (facing < 0 ? 28 : 0),
        Math.round(ridgeY(0, x + 14)) - 20,
      );
      ctx.scale(facing * 2, 2);
      rows.forEach((row, y) => {
        for (let i = 0; i < row.length; i++) {
          const color = bugColors[row[i]];
          if (color) {
            ctx.fillStyle = color;
            ctx.fillRect(i, y, 1, 1);
          }
        }
      });
      ctx.restore();
    }
    /* ---------- frame ---------- */
    function render(t) {
      if (!mask || W <= 0 || H <= 0) return;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.font = CW * 1.6 + 'px "Space Mono", monospace';
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      var c, r, x, y, i, a, ch;
      var night = isNight();
      var L = night ? QC : QA; // light colour used for ridges, rays and wordmark shimmer

      /* stars */
      stars.forEach(function (s) {
        a = 0.1 + 0.4 * (0.5 + 0.5 * Math.sin(t * 1.3 + s.ph));
        ctx.fillStyle = QW[q(a * 0.7)];
        ctx.fillText(s.ch, (s.c + 0.5) * CW, (s.r + 0.5) * CH);
      });

      /* sun (day) or white half moon (night): high in the sky, glow + ASCII halo + pixel disc */
      var sx = W * 0.86,
        sy = H * 0.26 + 3 * Math.sin(t * 0.6),
        SR = Math.max(14, Math.min(22, W * 0.015)),
        HR = Math.min(130, W * 0.1, H * 0.3);
      var gc = night ? "241,235,224" : "224,98,42";
      var GR = Math.max(0, Math.min(HR * 1.6, sy - 2, W - sx - 2)); // A temporarily narrow host has no room for a glow.
      var g = ctx.createRadialGradient(sx, sy, SR * 0.5, sx, sy, GR);
      g.addColorStop(0, "rgba(" + gc + "," + (night ? 0.18 : 0.32) + ")");
      g.addColorStop(0.35, "rgba(" + gc + "," + (night ? 0.06 : 0.1) + ")");
      g.addColorStop(1, "rgba(" + gc + ",0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(sx, sy, GR, 0, Math.PI * 2);
      ctx.fill();

      var ramp = " .:-=+*#";
      for (
        r = Math.max(0, Math.floor((sy - HR) / CH));
        r < Math.min(rows, Math.ceil((sy + HR) / CH));
        r++
      ) {
        for (
          c = Math.max(0, Math.floor((sx - HR) / CW));
          c < Math.min(cols, Math.ceil((sx + HR) / CW));
          c++
        ) {
          x = (c + 0.5) * CW;
          y = (r + 0.5) * CH;
          var dd = Math.hypot(x - sx, y - sy);
          if (dd < SR + 3 || dd > HR) continue;
          var n = (dd - SR) / (HR - SR),
            I =
              Math.pow(1 - n, 2) * (0.8 + 0.2 * Math.sin(t * 1.7 + dd * 0.04));
          I *=
            0.72 + 0.28 * Math.cos(10 * Math.atan2(y - sy, x - sx) + t * 0.35);
          var k = Math.min(7, Math.floor(I * 9));
          if (k < 1) continue;
          ctx.fillStyle = L[q(I * (night ? 0.45 : 0.7))];
          ctx.fillText(ramp[k], x, y);
        }
      }
      var P = Math.max(2, Math.round(SR / 9));
      for (var py = -SR; py <= SR; py += P)
        for (var px = -SR; px <= SR; px += P) {
          var dr = Math.hypot(px + P / 2, py + P / 2);
          if (dr > SR) continue;
          if (
            night &&
            Math.hypot(px + P / 2 - SR * 0.55, py + P / 2 + SR * 0.2) <
              SR * 0.78
          )
            continue; // crescent: bite out of the right side
          if (
            !night &&
            dr > SR - P * 1.5 &&
            hash(px, py, Math.floor(t * 3)) > 0.55
          )
            continue;
          ctx.fillStyle = night
            ? px + py < -SR * 0.6
              ? "#ffffff"
              : "#f1ebe0"
            : px + py < -SR * 0.6
              ? "#f08a4b"
              : "#e0622a";
          ctx.fillRect(Math.round(sx + px), Math.round(sy + py), P, P);
        }

      /* ghost wordmark: ASCII glyphs with a shimmer sweep */
      var band = (((t / 7) % 1.5) - 0.25) * cols,
        tick = Math.floor(t * 2),
        dense = "#%8@&";
      for (r = 0; r < rows; r++)
        for (c = 0; c < cols; c++) {
          var m = mask[r * cols + c];
          if (m < 0.18) continue;
          var wv = Math.exp(-Math.pow((c - band) / 11, 2)),
            hh = hash(c, r, tick);
          ch =
            m > 0.55
              ? hh > 0.93
                ? dense[Math.floor(hh * 50) % 5]
                : "#"
              : m > 0.35
                ? "+"
                : ":";
          if (wv > 0.1) {
            ctx.fillStyle = L[q(Math.min(0.85, wv * 0.95 * m))];
          } else {
            ctx.fillStyle = QW[q(m > 0.55 ? 0.24 : 0.12)];
          }
          ctx.fillText(ch, (c + 0.5) * CW, (r + 0.5) * CH);
        }

      /* ridges */
      var Y = [],
        z;
      for (i = 0; i < RZ.length; i++) {
        Y[i] = [];
        for (c = 0; c < cols; c++) Y[i][c] = ridgeY(i, (c + 0.5) * CW);
      }
      for (i = RZ.length - 1; i >= 0; i--) {
        z = RZ[i];
        ctx.fillStyle = "rgba(24,24,25,.93)";
        ctx.beginPath();
        ctx.moveTo(0, H);
        for (c = 0; c < cols; c++) ctx.lineTo((c + 0.5) * CW, Y[i][c]);
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fill();
        for (c = 0; c < cols; c++) {
          var top = Y[i][c],
            lim = i > 0 ? Y[i - 1][c] : H;
          var sl =
            (Y[i][Math.min(cols - 1, c + 1)] - Y[i][Math.max(0, c - 1)]) /
            (2 * CW);
          var rt = Math.floor(top / CH),
            fr = top / CH - rt;
          ch = sl < -0.3 ? "/" : sl > 0.3 ? "\\" : fr < 0.5 ? "-" : "_";
          // lighting: slopes facing the light are lit, slopes facing away fall into shadow
          var cx = (c + 0.5) * CW,
            toL = Math.sign(sx - cx),
            lit = Math.max(
              0.4,
              Math.min(
                1.35,
                0.95 + 2.2 * (-sl * toL) - (Math.abs(sx - cx) / W) * 0.25,
              ),
            );

          for (r = rt + 1; r < rows; r++) {
            y = (r + 0.5) * CH;
            if (y > lim + CH) break;
            var d = (y - top) / CH;
            if (((c + r) & 1) !== 0) continue;
            var hv = hash(c, r, Math.floor(t * 1.5));
            ch = d < 2.2 && hv > 0.55 ? ":" : ".";
            if (hv > 0.985) ch = "+";
            var fa =
              (0.2 + 0.62 * Math.max(0, 1 - d / 9)) *
              z.fill *
              (0.75 + 0.25 * hv) *
              lit;
            ctx.fillStyle = L[q(fa)];
            ctx.fillText(ch, (c + 0.5) * CW, y);
          }
        }
        ctx.beginPath();
        ctx.strokeStyle = L[q(z.a * (i === 0 ? 0.9 : 0.55))];
        ctx.lineWidth = i === 0 ? 1.6 : 1.1;
        ctx.lineJoin = "round";
        ctx.moveTo(0, Y[i][0]);
        for (c = 1; c < cols - 1; c++) {
          var mx = (c + 1) * CW,
            my = (Y[i][c] + Y[i][c + 1]) / 2;
          ctx.quadraticCurveTo((c + 0.5) * CW, Y[i][c], mx, my);
        }
        ctx.lineTo(W, Y[i][cols - 1]);
        ctx.stroke();
      }

      /* embers */
      for (var k = 0; k < 24; k++) {
        var ph = hash(k, 5),
          life = (t * (0.04 + hash(k, 2) * 0.05) + ph) % 1;
        var ex = hash(k, 1) * W + 16 * Math.sin(t * 0.4 + ph * 6),
          ey = H * 0.86 - life * H * 0.8;
        var ea = Math.sin(life * Math.PI) * (0.5 + 0.5 * Math.sin(t * 6 + k));
        ctx.fillStyle = k % 4 === 0 ? QC[q(ea * 0.7)] : L[q(ea)];
        ctx.fillRect(Math.round(ex), Math.round(ey), 2, 2);
      }
      walk(t);
    }
    let visible = false,
      frame = 0,
      elapsed = 3,
      last = 0;
    function tick(now) {
      if (now - last >= 33) {
        if (last) elapsed += Math.min(now - last, 100) / 1000;
        last = now;
        render(elapsed);
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      if (visible && !document.hidden && !reduced.matches)
        frame = requestAnimationFrame(tick);
      else render(elapsed);
    }
    const sizeObserver = new ResizeObserver(() => {
      size();
      render(elapsed);
    });
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    size();
    render(elapsed);
    sizeObserver.observe(scene);
    visibility.observe(scene);
    reduced.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizeObserver.disconnect();
      reduced.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }

  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const glyphs = "!<>-_/[]{}=+*^?#%&";
  function attach(footer) {
    const listeners = new AbortController(),
      options = { signal: listeners.signal };
    const scene = footer.querySelector(".glyph-scene");
    let stopScene;
    document.fonts.ready.then(() => {
      if (!listeners.signal.aborted)
        stopScene = createFooterScene(
          scene.querySelector("canvas"),
          scene,
          footer.querySelector("[data-wordmark]").textContent.trim(),
          reduced,
        );
    });
    for (const link of footer.querySelectorAll(".glyph-group a")) {
      const label = link.querySelector("span"),
        original = label.textContent;
      link.setAttribute("aria-label", original);
      label.setAttribute("aria-hidden", "true");
      let timer;
      function reset() {
        clearInterval(timer);
        timer = undefined;
        label.textContent = original;
      }
      function scramble() {
        if (timer || reduced.matches) return;
        let resolved = 0;
        timer = setInterval(() => {
          resolved += 0.45;
          if (resolved >= original.length) {
            reset();
            return;
          }
          label.textContent = Array.from(original, (c, i) =>
            i < resolved || c === " "
              ? c
              : glyphs[Math.floor(Math.random() * glyphs.length)],
          ).join("");
        }, 28);
      }
      link.addEventListener(
        "pointerenter",
        (e) => {
          if (e.pointerType !== "touch") scramble();
        },
        options,
      );
      link.addEventListener("focus", scramble, options);
      reduced.addEventListener("change", reset, options);
      listeners.signal.addEventListener("abort", reset, { once: true });
    }
    return () => {
      listeners.abort();
      stopScene?.();
    };
  }
  const active = new Map();
  function syncFooters() {
    for (const [footer, stop] of active)
      if (!footer.isConnected) {
        stop();
        active.delete(footer);
      }
    for (const footer of document.querySelectorAll(".glyph-footer"))
      if (!active.has(footer)) active.set(footer, attach(footer));
  }
  syncFooters();
  window.addEventListener("pagehide", () => {
    for (const stop of active.values()) stop();
    active.clear();
  });
  window.addEventListener("pageshow", syncFooters);
})();
