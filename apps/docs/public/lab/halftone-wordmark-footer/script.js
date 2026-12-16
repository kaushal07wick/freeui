for (const footer of document.querySelectorAll(".hwf-root")) {
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  footer.querySelector(".hwf-up").addEventListener("click", event => {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: motion.matches ? "instant" : "smooth" });
  });
  initializeWordmark(footer, motion);
}

function initializeWordmark(footer, motion) {
  const art = footer.querySelector(".hwf-art");
  const fallback = art.querySelector(".hwf-fallback");
  const wordmark = fallback.textContent.trim();
  const canvas = art.querySelector("canvas");
  const context = canvas.getContext("2d");
  const mask = document.createElement("canvas");
  const maskContext = mask.getContext("2d", { willReadFrequently: true });
  if (!context || !maskContext || !wordmark) return;

  art.setAttribute("aria-label", "Ripple the " + wordmark + " wordmark");
  const logo = art.querySelector(".hwf-outline");
  const outline = logo?.dataset.wordmark === wordmark
    ? new Path2D(logo.querySelector("path").getAttribute("d"))
    : null;
  const type = getComputedStyle(fallback);
  const font = size => type.fontWeight + " " + size + "px " + type.fontFamily;
  const ink = type.color;
  const accent = getComputedStyle(footer).getPropertyValue("--hwf-accent").trim();
  const brushes = Array.from({ length: 13 }, (_, index) => {
    context.fillStyle = "color-mix(in srgb, " + ink + ", " + accent + " " + index / 12 * 100 + "%)";
    return context.fillStyle;
  });

  const tile = document.createElement("canvas");
  tile.width = tile.height = 128;
  const texture = tile.getContext("2d");
  if (texture) {
    const pixels = texture.createImageData(128, 128);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const value = Math.random() < 0.5 ? 0 : 255;
      pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = value;
      pixels.data[i + 3] = Math.random() * 255;
    }
    texture.putImageData(pixels, 0, 0);
    footer.style.setProperty("--hwf-grain-image", "url(" + tile.toDataURL() + ")");
  }

  let width, height, dpr;
  let dots = new Float32Array();
  let pointer = null;
  let ring = null;
  let frame = 0;
  let visible = true;

  function layout() {
    width = art.clientWidth;
    height = art.clientHeight;
    if (!width || !height) return;
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    mask.width = width;
    mask.height = height;
    if (outline) {
      const box = logo.viewBox.baseVal;
      const scale = width * 0.99 / box.width;
      maskContext.setTransform(scale, 0, 0, scale, width * 0.005, height - box.y * scale * 0.15);
      maskContext.fill(outline);
    } else {
      maskContext.font = font(100);
      const size = 99 * width / maskContext.measureText(wordmark).width;
      maskContext.font = font(size);
      const metrics = maskContext.measureText(wordmark);
      const ascent = metrics.actualBoundingBoxAscent || size * 0.72;
      maskContext.fillText(wordmark, (width - metrics.width) / 2, height + ascent * 0.15);
    }
    const pixels = maskContext.getImageData(0, 0, width, height).data;
    const gap = Math.max(3, Math.min(6, width / 100));
    const points = [];
    for (let y = 0; y < height; y += gap) {
      for (let x = 0; x < width; x += gap) {
        // Nine alpha samples keep edge dots proportional to the ink in each cell.
        let sum = 0;
        for (let sy = 0.17; sy < 1; sy += 1 / 3) {
          for (let sx = 0.17; sx < 1; sx += 1 / 3) {
            const sampleX = Math.min(width - 1, Math.floor(x + sx * gap));
            const sampleY = Math.min(height - 1, Math.floor(y + sy * gap));
            sum += pixels[(sampleY * width + sampleX) * 4 + 3];
          }
        }
        const coverage = sum / (9 * 255);
        if (coverage < 0.06) continue;
        const homeX = x + gap / 2;
        const homeY = y + gap / 2;
        points.push(homeX, homeY, 0, 0, homeX, homeY, Math.sqrt(coverage) * gap * 0.45);
      }
    }
    dots = new Float32Array(points);
    art.toggleAttribute("data-ready", dots.length > 0);
    art.disabled = motion.matches || !dots.length;
    wake();
  }

  function draw(now) {
    frame = 0;
    if (!visible) return;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);
    if (ring && now - ring.time >= 900) ring = null;
    let moving = false;
    for (let i = 0; i < dots.length; i += 7) {
      let x = dots[i], y = dots[i + 1];
      let vx = dots[i + 2], vy = dots[i + 3];
      const hx = dots[i + 4], hy = dots[i + 5];
      if (ring) {
        const dx = hx - ring.x, dy = hy - ring.y;
        const distance = Math.hypot(dx, dy) || 1;
        const age = now - ring.time;
        const band = Math.max(0, 1 - Math.abs(distance - age * 0.9) / 26);
        const force = band * 3.2 * (1 - age / 900) / distance;
        vx += dx * force;
        vy += dy * force;
      }
      if (pointer) {
        const dx = x - pointer.x, dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance > 0 && distance < 80) {
          const force = (1 - distance / 80) * 2.6 / distance;
          vx += dx * force;
          vy += dy * force;
        }
      }
      vx = (vx + (hx - x) * 0.05) * 0.84;
      vy = (vy + (hy - y) * 0.05) * 0.84;
      x += vx;
      y += vy;
      if (Math.abs(vx) + Math.abs(vy) > 0.02 || Math.abs(x - hx) + Math.abs(y - hy) > 0.05) {
        moving = true;
      } else {
        x = hx;
        y = hy;
        vx = vy = 0;
      }
      dots[i] = x;
      dots[i + 1] = y;
      dots[i + 2] = vx;
      dots[i + 3] = vy;
      const warmth = Math.min(1, Math.hypot(x - hx, y - hy) / 28);
      context.fillStyle = brushes[Math.round(warmth * 12)];
      context.beginPath();
      context.arc(x, y, dots[i + 6], 0, Math.PI * 2);
      context.fill();
    }
    if (moving || ring) wake();
  }

  function wake() {
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }

  function position(event) {
    const bounds = art.getBoundingClientRect();
    return { x: event.clientX - bounds.left, y: event.clientY - bounds.top };
  }

  art.addEventListener("pointermove", event => {
    if (art.disabled || event.pointerType === "touch") return;
    pointer = position(event);
    wake();
  });
  art.addEventListener("pointerleave", () => {
    pointer = null;
    wake();
  });
  art.addEventListener("pointerdown", event => {
    if (art.disabled || event.button !== 0) return;
    ring = { ...position(event), time: performance.now() };
    wake();
  });
  art.addEventListener("click", event => {
    if (art.disabled || event.detail !== 0) return;
    ring = { x: width / 2, y: height * 0.7, time: performance.now() };
    wake();
  });
  motion.addEventListener("change", () => {
    pointer = ring = null;
    layout();
  });
  new ResizeObserver(layout).observe(art);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else pointer = null;
  }).observe(art);
  document.fonts.load(font(100), wordmark).then(layout, layout);
  layout();
}
