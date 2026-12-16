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
      if (!cells[index] || y < 0 || y > bars[index].getBoundingClientRect().height) {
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
