function mountGhostboardMark(element, defineDensity) {
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const fill = (sd, s = 0.05) => cl(0.5 - sd / s);
  const circ = (u, v, x, y, r) => Math.hypot(u - x, v - y) - r;
  const ell = (u, v, x, y, rx, ry) =>
    (Math.hypot((u - x) / rx, (v - y) / ry) - 1) * Math.min(rx, ry);
  const rot = (u, v, a) => [
    u * Math.cos(a) + v * Math.sin(a),
    -u * Math.sin(a) + v * Math.cos(a),
  ];
  const hash = (a, b) => {
    const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  function seg(px, py, ax, ay, bx, by) {
    const dx = bx - ax,
      dy = by - ay,
      h = cl(((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy || 1));
    return Math.hypot(px - ax - dx * h, py - ay - dy * h);
  }
  function poly(px, py, P) {
    // signed distance, negative inside
    let d = Infinity,
      s = 1;
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [ax, ay] = P[j],
        [bx, by] = P[i];
      d = Math.min(d, seg(px, py, ax, ay, bx, by));
      if (by > py !== ay > py && px < ((ax - bx) * (py - by)) / (ay - by) + bx)
        s = -s;
    }
    return s * d;
  }
  const stars = (u, v, t, n, seed) => {
    let d = 0;
    for (let i = 0; i < n; i++)
      if (
        Math.hypot(
          u - (hash(i, seed) * 2.4 - 1.2),
          v - (hash(i, seed + 1) * 2 - 1),
        ) < 0.04
      )
        d = 0.2 + 0.6 * (0.5 + 0.5 * Math.sin(t * 2 + i * 2));
    return d;
  };

  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(
    (x) => (x + 0.5) / 16,
  );
  const RAMPS = { ascii: " .:-=+*#%@", blocks: " ░▒▓█" };
  const DOT = [
    [1, 8],
    [2, 16],
    [4, 32],
    [64, 128],
  ];

  // Characters are ~0.6 as wide as tall, so u is scaled to keep shapes round.
  function render(fn, W, H, t, style) {
    const sx = 0.6 / (H / 2),
      out = [];
    const at = (c, r) =>
      cl(fn((c - W / 2 + 0.5) * sx, (r - H / 2 + 0.5) / (H / 2), t));
    for (let r = 0; r < H; r++) {
      let line = "";
      for (let c = 0; c < W; c++) {
        if (style === "braille") {
          let bits = 0;
          for (let y = 0; y < 4; y++)
            for (let x = 0; x < 2; x++) {
              const gx = c * 2 + x,
                gy = r * 4 + y;
              if (
                at(c - 0.25 + x * 0.5, r - 0.375 + y * 0.25) >
                BAYER[(gy % 4) * 4 + (gx % 4)]
              )
                bits |= DOT[y][x];
            }
          line += String.fromCharCode(0x2800 + bits);
        } else {
          const ramp = RAMPS[style];
          line +=
            ramp[
              Math.min(
                ramp.length - 1,
                Math.floor(
                  at(c, r) * (ramp.length - 1) + BAYER[(r % 4) * 4 + (c % 4)],
                ),
              )
            ];
        }
      }
      out.push(line);
    }
    return out.join("\n");
  }

  const density = defineDensity({
    cl,
    fill,
    circ,
    ell,
    rot,
    hash,
    seg,
    poly,
    stars,
  });
  const big = element.querySelector(".stage pre");
  const mini = element.querySelector(".mini pre");
  const modeButtons = element.querySelectorAll("[data-glyph]");
  const themeButton = element.querySelector("[data-theme-toggle]");
  const dark = matchMedia("(prefers-color-scheme: dark)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const stillTime = 1.2;
  let style = "ascii";
  let requestedTheme;
  let frame = 0;
  let elapsed = stillTime;
  let lastDraw;
  let visible = true;

  function draw() {
    big.textContent = render(density, 46, 22, elapsed, style);
  }

  function tick(now) {
    if (lastDraw === undefined) lastDraw = now;
    if (now - lastDraw >= 80) {
      elapsed += (now - lastDraw) / 1000;
      lastDraw = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }

  function syncPlayback() {
    cancelAnimationFrame(frame);
    lastDraw = undefined;
    if (still.matches) {
      elapsed = stillTime;
      draw();
    } else if (visible && !document.hidden) {
      frame = requestAnimationFrame(tick);
    }
  }

  function syncTheme() {
    const theme = requestedTheme ?? (dark.matches ? "dark" : "light");
    element.dataset.theme = theme;
    themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  }

  themeButton.addEventListener("click", () => {
    requestedTheme = element.dataset.theme === "dark" ? "light" : "dark";
    syncTheme();
  });
  for (const button of modeButtons) {
    button.addEventListener("click", () => {
      style = button.dataset.glyph;
      for (const item of modeButtons)
        item.setAttribute("aria-pressed", String(item === button));
      mini.textContent = render(density, 14, 7, stillTime, style);
      draw();
    });
  }

  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    syncPlayback();
  }).observe(element);
  dark.addEventListener("change", syncTheme);
  still.addEventListener("change", syncPlayback);
  document.addEventListener("visibilitychange", syncPlayback);
  syncTheme();
  mini.textContent = render(density, 14, 7, stillTime, style);
  draw();
  syncPlayback();
}
