/* Each standalone footer initializes only the effects present in its markup. */
(() => {
  const vertex = `
  attribute vec2 position;
  uniform vec2 size;
  varying vec2 pixel;
  void main() {
    pixel = (position * .5 + .5) * size;
    gl_Position = vec4(position, 0., 1.);
  }
`;

  const fragment = `
  precision highp float;
  varying vec2 pixel;
  uniform vec2 contact, electrode;
  uniform float energy, clock;

  float noise(float x, float seed) {
    float k = floor(x);
    vec2 hash = fract(sin(vec2(k, k + 1.) * 127.1 + seed) * 4375.53);
    return mix(hash.x, hash.y, fract(x)) * 2. - 1.;
  }

  // In local coordinates the ends stay fixed while the path kinks between them.
  float filament(vec2 start, vec2 end, float seed) {
    vec2 span = end - start;
    float len = max(length(span), 1.);
    vec2 dir = span / len;
    vec2 p = pixel - start;
    float along = dot(p, dir);
    float t = clamp(along / len, 0., 1.);
    float bend = sin(3.14159 * t) * min(len * .18, 13.) *
      (noise(t * 6., seed) + .37 * noise(t * 19., seed + 4.));
    return length(vec2(along - t * len, dot(p, vec2(-dir.y, dir.x)) - bend));
  }

  void main() {
    float radius = length(pixel - contact);
    float corona = exp(-radius / (6. + 17. * energy)) * energy;
    vec3 light = vec3(.12, .48, 1.) * corona * .68;
    if (energy > .16) {
      float cycle = clock * 6. + contact.x * .001;
      float seed = floor(cycle) * 1.73;
      float pulse = sin(3.14159 * fract(cycle));
      float mainWire = filament(contact, electrode, seed);
      vec2 fork = contact + (electrode - contact) * .64;
      fork.y += (8. + 14. * energy) * noise(.5, seed + 2.);
      float branch = filament(contact, fork, seed + 3.);
      float arc = smoothstep(.16, .7, energy) * pulse * pulse;
      light += arc * (vec3(.23, .54, 1.) * exp(-mainWire / 4.5)
        + vec3(.87, .97, 1.) * exp(-mainWire * 1.65)
        + vec3(.32, .74, 1.) * exp(-branch * 1.2));
    }
    gl_FragColor = vec4(light, max(light.r, max(light.g, light.b)));
  }
`;

  function createRenderer(canvas) {
    const gl = canvas.getContext("webgl", {
      alpha: true,
      depth: false,
      stencil: false,
      antialias: false,
    });
    if (!gl) return null;
    const program = gl.createProgram();
    if (!program) return null;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, vertex],
      [gl.FRAGMENT_SHADER, fragment],
    ]) {
      const shader = gl.createShader(type);
      if (shader) {
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(program, shader);
        gl.deleteShader(shader);
      }
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return null;
    }
    const buffer = gl.createBuffer();
    if (!buffer) {
      gl.deleteProgram(program);
      return null;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW,
    );
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const size = gl.getUniformLocation(program, "size");
    const clock = gl.getUniformLocation(program, "clock");
    const energy = gl.getUniformLocation(program, "energy");
    const contact = gl.getUniformLocation(program, "contact");
    const electrode = gl.getUniformLocation(program, "electrode");
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE);

    return {
      clear() {
        gl.disable(gl.SCISSOR_TEST);
        gl.clear(gl.COLOR_BUFFER_BIT);
      },
      draw(cells, width, height, time) {
        const scale = Math.min(devicePixelRatio, 1.5);
        const w = Math.round(width * scale),
          h = Math.round(height * scale);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
        }
        gl.viewport(0, 0, w, h);
        this.clear();
        gl.enable(gl.SCISSOR_TEST);
        gl.uniform2f(size, width, height);
        gl.uniform1f(clock, (time / 1000) % 900);
        cells.forEach(({ x, y, charge }, index) => {
          if (!charge) return;
          const step = width / cells.length;
          const seam = (index + (x >= (index + 0.5) * step ? 1 : 0)) * step;
          const endX =
            x + Math.sign(seam - x) * Math.min(90, Math.abs(seam - x));
          const endY = y + (height * 0.4 > y ? 1 : -1) * (12 + 19 * charge);
          gl.scissor(
            Math.floor((Math.min(x, endX) - 96) * scale),
            Math.floor((y - 96) * scale),
            Math.ceil((Math.abs(endX - x) + 192) * scale),
            Math.ceil(192 * scale),
          );
          gl.uniform2f(contact, x, y);
          gl.uniform2f(electrode, endX, endY);
          gl.uniform1f(energy, charge);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        });
      },
      dispose() {
        gl.deleteBuffer(buffer);
        gl.deleteProgram(program);
      },
    };
  }

  function rubBar(cell, previous, x, y, time) {
    if (!previous || time - previous.time > 220)
      return { x, y, dx: 0, dy: 0, time };
    const dx = x - previous.x,
      dy = y - previous.y;
    const distance = Math.hypot(dx, dy);
    if (distance < 1.5) return previous;
    const reversed = dx * previous.dx + dy * previous.dy < -0.35 * distance;
    cell.x = x;
    cell.y = y;
    cell.charge = Math.min(
      1,
      cell.charge + Math.min(distance, 85) / 310 + (reversed ? 0.14 : 0),
    );
    return { x, y, dx: dx / distance, dy: dy / distance, time };
  }

  function fadeBars(cells, elapsed) {
    const fade = Math.exp(-Math.max(0, elapsed) / 470);
    for (const cell of cells) {
      cell.charge *= fade;
      if (cell.charge < 0.012) cell.charge = 0;
    }
    return cells.some((cell) => cell.charge > 0);
  }

  function staticCharge(canvas) {
    const horizon = canvas.closest(".reel-footer-horizon");
    const bars = Array.from(canvas.parentElement.querySelectorAll("i"));
    const cells = bars.map(() => ({ x: 0, y: 0, charge: 0 }));
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let previous = null,
      frame = 0,
      last = 0,
      renderer = null,
      tried = false;
    let visible = true;

    function stop() {
      previous = null;
      cancelAnimationFrame(frame);
      frame = 0;
      cells.forEach((cell) => {
        cell.charge = 0;
      });
      renderer?.clear();
    }
    function paint(time) {
      frame = 0;
      const active = fadeBars(cells, time - last);
      last = time;
      if (active) {
        renderer.draw(cells, canvas.clientWidth, canvas.clientHeight, time);
        frame = requestAnimationFrame(paint);
      } else renderer.clear();
    }
    function leave() {
      previous = null;
    }
    function rub(event) {
      if (
        !event.isPrimary ||
        motion.matches ||
        !visible ||
        document.hidden ||
        (tried && !renderer)
      )
        return;
      const bounds = canvas.getBoundingClientRect();
      const x = event.clientX - bounds.left,
        y = bounds.bottom - event.clientY;
      const index = Math.floor((x / bounds.width) * cells.length);
      if (!cells[index] || y < 0 || y > bars[index].offsetHeight) {
        leave();
        return;
      }
      const now = performance.now();
      const cell = cells[index];
      previous = rubBar(cell, previous, x, y, now);
      if (!cell.charge) return;
      if (!tried) {
        tried = true;
        renderer = createRenderer(canvas);
      }
      if (!renderer) return;
      if (!frame) {
        last = now;
        frame = requestAnimationFrame(paint);
      }
    }
    function lose(event) {
      event.preventDefault();
      renderer = null;
      tried = true;
      stop();
    }
    function restore() {
      tried = false;
    }
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) stop();
    });
    observer.observe(canvas);
    horizon.addEventListener("pointermove", rub);
    horizon.addEventListener("pointerleave", leave);
    horizon.addEventListener("pointercancel", leave);
    canvas.addEventListener("webglcontextlost", lose);
    canvas.addEventListener("webglcontextrestored", restore);
    document.addEventListener("visibilitychange", stop);
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      stop();
      renderer?.dispose();
      horizon.removeEventListener("pointermove", rub);
      horizon.removeEventListener("pointerleave", leave);
      horizon.removeEventListener("pointercancel", leave);
      canvas.removeEventListener("webglcontextlost", lose);
      canvas.removeEventListener("webglcontextrestored", restore);
      document.removeEventListener("visibilitychange", stop);
      motion.removeEventListener("change", stop);
    };
  }
  const chargeCanvas = document.querySelector(".reel-static-charge");
  if (chargeCanvas) staticCharge(chargeCanvas);
})();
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
    const animateOnEntry = document.body.dataset.design !== "published";
    const palettes = {
      original: ["#697d64", "#5f7677", "#4d7186", "#3d658e", "#30539b", "#2045bd"],
      marquee: ["#1100da", "#301bdf", "#5036f2", "#725cfa", "#9c8cff", "#c9c3ff"],
      published: ["#b5b8ba", "#929698", "#777b7d", "#616567", "#4c5052", "#373b3d"],
    };
    const inks = palettes[document.body.dataset.design] || nightInks;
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
      build();
    }

    build();
    document.fonts.ready.then(build);
    const observer = new ResizeObserver(resize);
    observer.observe(stage);
    const entry = new IntersectionObserver(
      ([visible]) => {
        if (visible.intersectionRatio < 0.25) return;
        entry.disconnect();
        if (!motion.matches) {
          introStart = performance.now();
          requestDraw();
        }
      },
      { threshold: 0.25 },
    );
    if (animateOnEntry) entry.observe(stage);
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

const gridButton = document.querySelector(
  '[aria-controls="footer-print-grid"]',
);
if (gridButton) {
  const grid = document.getElementById("footer-print-grid");
  gridButton.addEventListener("click", () => {
    grid.hidden = !grid.hidden;
    gridButton.textContent = grid.hidden ? "Show grid" : "Hide grid";
    gridButton.setAttribute("aria-expanded", String(!grid.hidden));
  });
  gridButton.setAttribute("aria-expanded", String(!grid.hidden));
}
const track = document.querySelector(".timeline-cards");
if (track) {
  const [previous, next] = document.querySelectorAll(".timeline-track button");
  function update() {
    previous.disabled = track.scrollLeft < 2;
    next.disabled =
      track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
  }
  for (const [button, direction] of [
    [previous, -1],
    [next, 1],
  ]) {
    button.addEventListener("click", () =>
      track.scrollBy({
        left: direction * (track.children[1].offsetLeft - track.children[0].offsetLeft),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      }),
    );
  }
  track.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(track);
  update();
}
const groups = document.querySelectorAll(".reel-footer-directory details");
if (groups.length) {
  const desktop = matchMedia("(min-width: 701px)");
  const layout = () =>
    groups.forEach((group) => {
      group.open = desktop.matches;
    });
  desktop.addEventListener("change", layout);
  layout();
}
