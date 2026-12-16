(() => {
  const width = 1400;
  const height = 228;
  const baseline = 194;
  const letterWidth = 1344;
  const name = "REEL INDEX";
  const nightInks = [
    "#89a8c9",
    "#a7c6e7",
    "#c8dded",
    "#ecf5f8",
    "#94ddff",
    "#6ce0ff",
  ];
  const wakeDuration = 660;

  // Sample the same lettering as the outline so the dots settle back into the brand.
  function sampleLetters(font) {
    const plate = document.createElement("canvas");
    plate.width = width;
    plate.height = height;
    const ctx = plate.getContext("2d", { willReadFrequently: true });
    if (!ctx) return [];
    ctx.font = font;
    ctx.translate((width - letterWidth) / 2, baseline);
    ctx.scale(letterWidth / ctx.measureText(name).width, 1);
    ctx.fillText(name, 0, 0);
    const pixels = ctx.getImageData(0, 0, width, height).data;
    const points = [];
    for (let y = 0, row = 0; y < height; y += 6, row++) {
      for (let x = (row % 2) * 3; x < width; x += 6) {
        if (pixels[(y * width + x) * 4 + 3] > 140) {
          points.push({
            x,
            y,
            dx: 0,
            dy: 0,
            ink: 0,
            sweptAt: -Infinity,
            pullX: 0,
            pullY: 0,
            dye: 0,
          });
        }
      }
    }
    return points;
  }

  function wordmark(stage) {
    const outline = stage.querySelector("svg");
    const inks = document.body.dataset.design === "marquee-reveal"
      ? ["#1100da", "#301bdf", "#5036f2", "#725cfa", "#9c8cff", "#c9c3ff"]
      : nightInks;
    const canvas = stage.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let points = [],
      frame = 0,
      last = 0,
      disposed = false;
    let scale = 1,
      scaleY = 1,
      top = 0,
      pointer = null,
      pulse = null;
    let reach = 64;
    let introStart = null;

    function draw(now) {
      frame = 0;
      const dt = Math.min(48, now - last || 16);
      last = now;
      const ease = 1 - Math.exp(-dt / 45);
      const fade = Math.exp(-dt / 145);
      if (pulse && now - pulse.started >= 300) pulse = null;
      const progress = pulse ? (now - pulse.started) / 300 : 0;
      const buckets = inks.map(() => new Path2D());
      const travel =
        introStart === null ? 1 : Math.min(1, (now - introStart) / 1300);
      const crest = travel * (width + 320) - 160;
      let settling = travel < 1;
      ctx.clearRect(0, -top, width, height + 2 * top);
      for (const point of points) {
        let dx = 0,
          dy = 0,
          ink = 0;
        if (travel < 1) {
          const wave = Math.max(0, 1 - Math.abs(point.x - crest) / 160) ** 2;
          dy = -12 * wave;
          ink = wave;
        }
        if (pointer) {
          const x = point.x - pointer.x,
            y = point.y - pointer.y;
          const distance = Math.hypot(x, y);
          const force = Math.max(0, 1 - distance / reach) ** 2;
          dx = (reach * 0.32 * force * x) / (distance || 1);
          dy += (reach * 0.32 * force * y) / (distance || 1);
          ink = Math.max(ink, Math.min(1, force * 2.6));
        }
        if (pulse) {
          const x = point.x - pulse.x,
            y = point.y - pulse.y;
          const distance = Math.hypot(x, y);
          const edge = Math.max(0, 1 - distance / reach);
          const wave =
            Math.max(0, 1 - Math.abs(distance / reach - progress) / 0.32) *
            edge;
          dx += (reach * 0.24 * wave * x) / (distance || 1);
          dy += (reach * 0.24 * wave * y) / (distance || 1);
          ink = Math.max(ink, wave);
        }
        const age = Math.max(0, now - point.sweptAt) / wakeDuration;
        if (age < 1) {
          const weight = (1 - age) ** 2;
          dx += point.pullX * weight;
          dy += point.pullY * weight;
          ink = Math.max(ink, point.dye * weight);
          settling = true;
        }
        point.dx += (dx - point.dx) * ease;
        point.dy += (dy - point.dy) * ease;
        point.ink = Math.max(ink, point.ink * fade);
        if (
          Math.abs(dx - point.dx) + Math.abs(dy - point.dy) > 0.12 ||
          point.ink - ink > 0.025
        )
          settling = true;
        const path = buckets[Math.round(point.ink * (inks.length - 1))];
        const x = point.x + point.dx,
          y = point.y + point.dy,
          r = 1.25 + 1.35 * point.ink;
        const stretch = Math.min(10, Math.hypot(point.dx, point.dy) * 0.36);
        const angle = Math.atan2(point.dy, point.dx);
        path.moveTo(
          x + (r + stretch) * Math.cos(angle),
          y + (r + stretch) * Math.sin(angle),
        );
        path.ellipse(x, y, r + stretch, r, angle, 0, Math.PI * 2);
      }
      buckets.forEach((path, i) => {
        ctx.fillStyle = inks[i];
        ctx.fill(path);
      });
      if (settling || pulse) requestDraw();
    }
    function requestDraw() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function resize() {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height || !outline) return;
      const dpr = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(bounds.width * dpr);
      canvas.height = Math.round(bounds.height * dpr);
      scale = bounds.width / width;
      reach = Math.max(36, Math.min(64, 64 * scale)) / scale;
      scaleY = outline.getBoundingClientRect().height / height;
      top = (bounds.height / scaleY - height) / 2;
      ctx.setTransform(
        canvas.width / width,
        0,
        0,
        canvas.height / (height + 2 * top),
        0,
        (canvas.height / (height + 2 * top)) * top,
      );
      requestDraw();
    }
    function build() {
      if (disposed || !outline) return;
      const style = getComputedStyle(outline);
      points = sampleLetters(
        style.fontWeight + " " + style.fontSize + " " + style.fontFamily,
      );
      resize();
    }
    // Paint the swept segment into the lettering so fast passes leave a continuous wake.
    function sweep(from, to, time) {
      const vx = to.x - from.x,
        vy = to.y - from.y;
      const length = Math.hypot(vx, vy);
      if (!length) return;
      const ux = vx / length,
        uy = vy / length;
      const left = Math.min(from.x, to.x) - reach,
        right = Math.max(from.x, to.x) + reach;
      const pull = reach * Math.min(0.48, 0.18 + (length / reach) * 0.4);
      for (const point of points) {
        if (point.x < left || point.x > right) continue;
        const x = point.x - from.x,
          y = point.y - from.y;
        const along = Math.max(0, Math.min(length, x * ux + y * uy));
        const distance = Math.hypot(x - along * ux, y - along * uy) / reach;
        if (distance >= 1) continue;
        const strength = (1 - distance ** 2) ** 2;
        const remaining = Math.max(
          0,
          1 - (time - point.sweptAt) / wakeDuration,
        );
        if (strength < point.dye * remaining ** 2) continue;
        point.pullX = ux * pull * strength;
        point.pullY = uy * pull * strength;
        point.dye = strength;
        point.sweptAt = time;
      }
    }
    function track(e) {
      if (motion.matches || !e.isPrimary) return;
      const bounds = canvas.getBoundingClientRect();
      const next = {
        x: (e.clientX - bounds.left) / scale,
        y: (e.clientY - bounds.top) / scaleY - top,
      };
      const time = performance.now();
      if (pointer && e.type === "pointermove") sweep(pointer, next, time);
      pointer = next;
      if (e.type === "pointerdown") pulse = { ...next, started: time };
      requestDraw();
    }
    function leave() {
      pointer = null;
      requestDraw();
    }
    function release(e) {
      if (e.pointerType !== "mouse") leave();
    }
    function reset() {
      pointer = null;
      pulse = null;
      introStart = null;
      if (stage instanceof HTMLButtonElement) stage.disabled = motion.matches;
      build();
    }

    function replay() {
      if (motion.matches) return;
      introStart = performance.now();
      requestDraw();
    }

    reset();
    document.fonts.ready.then(build);
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    const entry = new IntersectionObserver(
      ([visible]) => {
        if (visible.intersectionRatio < 0.25) return;
        entry.disconnect();
        replay();
      },
      { threshold: 0.25 },
    );
    entry.observe(stage);
    if (stage instanceof HTMLButtonElement) stage.addEventListener("click", replay);
    stage.addEventListener("pointermove", track);
    stage.addEventListener("pointerdown", track);
    stage.addEventListener("pointerleave", leave);
    stage.addEventListener("pointercancel", leave);
    stage.addEventListener("pointerup", release);
    motion.addEventListener("change", reset);
    return () => {
      disposed = true;
      observer.disconnect();
      entry.disconnect();
      cancelAnimationFrame(frame);
      stage.removeEventListener("click", replay);
      stage.removeEventListener("pointermove", track);
      stage.removeEventListener("pointerdown", track);
      stage.removeEventListener("pointerleave", leave);
      stage.removeEventListener("pointercancel", leave);
      stage.removeEventListener("pointerup", release);
      motion.removeEventListener("change", reset);
    };
  }
  document.querySelectorAll(".reel-signature-band").forEach(wordmark);
})();
