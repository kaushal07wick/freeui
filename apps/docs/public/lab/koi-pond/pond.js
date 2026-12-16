/* FreeUI browser adapter for @hxlfed/koipond. See KOIPOND-LICENSE.txt and THREE-LICENSE.txt. */
var createKoiPond = (() => {
  const black = ['#000', '#000', '#000', '#000'];
  const looks = {
    natural: { mode: 'color', palette: black, deep: '#062a33', shallow: '#175a56', tint: '#f2fbf8', pixel: 1 },
    ink: { mode: 'ink', palette: black, deep: '#283850', shallow: '#80998c', tint: '#ffffff', pixel: 1, floor: 'pebbles', clarity: 1 },
    violet: { mode: 'dither', palette: ['#09080f', '#2a2160', '#6c5ce7', '#e4dfff'], deep: '#05040a', shallow: '#15122a', pixel: 2 },
  };
  // Light, waves and rain match the published pond's demo settings.
  for (const look of Object.values(looks)) Object.assign(look, { caustics: 2.1, waves: 1.9 });
  const hasLook = (name) => Object.hasOwn(looks, name);
  const unit = (value) => Math.max(0, Math.min(1, value));
  const makeLayer = () => document.createElement('canvas');

  function createFlatStage(canvas, engine) {
    const context = canvas.getContext('2d');
    if (!context) throw new Error('A canvas rendering context is required for the pond.');
    // The software path shares the same school and interactions. Limit the resolution of
    // the ordered-dither pass when running on a device without WebGL2.
    const frame = makeLayer();
    const ctx = frame.getContext('2d', { willReadFrequently: true });
    const bayer = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
    const palette = looks.violet.palette.map(hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)));
    let backdrop;
    return {
      setSize(width, height) { canvas.width = width; canvas.height = height; },
      setBackdrop(image) { backdrop = image; },
      render(pond, look, under, top) {
        const factor = Math.min(1, (look.mode === 'dither' ? 440 : 820) / Math.max(pond.w, pond.h));
        const w = Math.max(1, Math.round(pond.w * factor));
        const h = Math.max(1, Math.round(pond.h * factor));
        if (frame.width !== w || frame.height !== h) { frame.width = w; frame.height = h; }
        const shade = ctx.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.hypot(w, h) / 2);
        shade.addColorStop(0, look.deep);
        shade.addColorStop(1, look.shallow);
        ctx.fillStyle = shade;
        ctx.fillRect(0, 0, w, h);
        if (backdrop) {
          const scale = Math.max(w / backdrop.naturalWidth, h / backdrop.naturalHeight);
          const bw = backdrop.naturalWidth * scale, bh = backdrop.naturalHeight * scale;
          ctx.drawImage(backdrop, (w - bw) / 2, (h - bh) / 2, bw, bh);
          ctx.globalAlpha = look.mode === 'ink' ? .58 : .24;
          ctx.fillRect(0, 0, w, h);
          ctx.globalAlpha = 1;
        }
        engine.drawUnder(under.getContext('2d'), pond, .8, true);
        engine.drawTop(top.getContext('2d'), pond);
        ctx.drawImage(under, 0, 0, w, h);
        ctx.drawImage(top, 0, 0, w, h);
        for (const ripple of pond.ripples) {
          if (ripple.age < 0 || ripple.age >= 1 || ripple.kind === 'wake') continue;
          ctx.strokeStyle = 'rgba(223, 246, 239, ' + (1 - ripple.age) * ripple.power * .28 + ')';
          ctx.beginPath();
          ctx.arc(ripple.x * factor, ripple.y * factor, 1 + ripple.age * factor * Math.min(pond.w, pond.h) * .08, 0, Math.PI * 2);
          ctx.stroke();
        }
        if (look.mode === 'dither') {
          const pixels = ctx.getImageData(0, 0, w, h);
          const data = pixels.data;
          for (let y = 0, i = 0; y < h; y++) {
            for (let x = 0; x < w; x++, i += 4) {
              const light = (.299 * data[i] + .587 * data[i + 1] + .114 * data[i + 2]) / 255;
              const level = Math.min(3, Math.floor(light * 3 + bayer[(y % 4) * 4 + x % 4] / 16));
              const color = palette[level];
              data[i] = color[0]; data[i + 1] = color[1]; data[i + 2] = color[2];
            }
          }
          ctx.putImageData(pixels, 0, 0);
        }
        context.imageSmoothingEnabled = look.mode !== 'dither';
        context.drawImage(frame, 0, 0, canvas.width, canvas.height);
      },
      dispose() { backdrop = null; frame.width = frame.height = 1; },
    };
  }

  function createKoiPond(canvas, options = {}) {
    if (!(canvas instanceof HTMLCanvasElement)) throw new TypeError('createKoiPond expects a canvas.');
    const engine = options.engine ?? window.KoiEngine;
    if (!engine) throw new Error('Load assets/koi-engine.js before creating a pond.');
    let name = options.look ?? 'natural';
    if (!hasLook(name)) throw new RangeError('Unknown pond look: ' + name);
    const under = makeLayer(), top = makeLayer();
    const gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    const stage = gl ? engine.createStage(canvas) : null;
    const flat = stage ? null : createFlatStage(canvas, engine);
    const renderer = stage || flat;
    const fish = stage && engine.createFish3D(stage.renderer);
    const props = stage && engine.createProps3D(stage.renderer);
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const controller = new AbortController();
    const listen = (target, event, handler, extra = {}) => target.addEventListener(event, handler, { ...extra, signal: controller.signal });
    let pond, dpr = 1, last = null, raf = 0, acc = 0;
    let visible = true, closed = false, loadId = 0;
    let origin = [.5, .5], previousTap, held, timer;
    const flow = { x: 0, y: 0 };

    function fit() {
      const rect = canvas.getBoundingClientRect();
      if (rect.width < 1 || rect.height < 1) return;
      const w = Math.round(rect.width), h = Math.round(rect.height);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      if (pond && w === pond.w && h === pond.h && ratio === dpr) return;
      dpr = ratio;
      renderer.setSize(Math.round(w * dpr), Math.round(h * dpr));
      under.width = top.width = w;
      under.height = top.height = h;
      if (pond) pond.resize(w, h);
      else {
        pond = new engine.Pond({ width: w, height: h, fish: options.fish ?? (w < 700 ? 9 : 18), fishSize: .18, pads: 4, petals: 10, minnows: 4, seed: options.seed ?? 7 });
        pond.rain = .65;
        if (motion.matches) for (let i = 0; i < 120; i++) pond.step(1 / 60);
      }
      pond.border = Math.min(w, h) * .06;
      refresh();
    }

    function draw(now) {
      raf = 0;
      if (!pond || !visible || closed || document.hidden) return;
      const dt = last === null || motion.matches ? 0 : Math.min(.1, (now - last) / 1000);
      last = now;
      const weight = Math.exp(-dt * 1.4);
      const limit = Math.min(1, 1.6 / (Math.hypot(flow.x, flow.y) || 1));
      flow.x *= weight * limit; flow.y *= weight * limit;
      pond.current = flow;
      pond.style = name;
      acc += dt;
      while (acc >= 1 / 60) { pond.step(1 / 60); acc -= 1 / 60; }
      if (stage) {
        engine.drawUnder(under.getContext('2d'), pond, .8, false);
        props.render(pond, pond.w, pond.h, engine.stonesFor(pond).stones);
        engine.drawTop(top.getContext('2d'), pond, true);
        fish.render(pond, pond.w, pond.h);
        stage.render({ under, top, pond, look: looks[name], dpr, props: props.texture, fish: fish.texture, origin, immediate: motion.matches });
      } else flat.render(pond, looks[name], under, top);
      if (!motion.matches) refresh();
    }

    function refresh() {
      if (!raf && !closed && pond && visible && !document.hidden) raf = requestAnimationFrame(draw);
    }
    function pause() {
      cancelAnimationFrame(raf); raf = 0; last = null;
    }
    function tapPosition(event) {
      const rect = canvas.getBoundingClientRect();
      return [unit((event.clientX - rect.left) / rect.width), unit((event.clientY - rect.top) / rect.height)];
    }
    function release() { clearTimeout(timer); held = null; }
    function feed(x = .5, y = .5) {
      if (!closed && pond) { pond.feed(unit(x) * pond.w, unit(y) * pond.h); refresh(); }
    }
    function ripple(x = .5, y = .5) {
      if (!closed && pond) { pond.ripple(unit(x) * pond.w, unit(y) * pond.h); refresh(); }
    }
    function setLook(value) {
      if (!hasLook(value)) throw new RangeError('Unknown pond look: ' + value);
      name = value; refresh();
    }
    async function setBackdrop(url) {
      const id = ++loadId;
      if (closed) return;
      let image = null;
      if (url) {
        image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = String(url);
        try { await image.decode(); }
        catch (error) { if (id === loadId && !closed) throw error; return; }
      }
      if (id === loadId && !closed) { renderer.setBackdrop(image); refresh(); }
    }
    if (options.interactive !== false) {
      listen(canvas, 'pointermove', event => {
        if (!pond) return;
        const [x, y] = tapPosition(event);
        pond.setPointer(x * pond.w, y * pond.h, true);
        if (held && Math.hypot(event.clientX - held[0], event.clientY - held[1]) > 10) release();
      });
      listen(canvas, 'pointerdown', event => {
        if (!event.isPrimary || event.button !== 0 || !pond) return;
        release();
        origin = tapPosition(event);
        const now = performance.now();
        if (previousTap && now - previousTap.t < 320 && Math.hypot(event.clientX - previousTap.x, event.clientY - previousTap.y) < 24) feed(...origin);
        else {
          pond.splash(origin[0] * pond.w, origin[1] * pond.h);
          held = [event.clientX, event.clientY];
          timer = setTimeout(() => feed(...origin), 550);
        }
        previousTap = { t: now, x: event.clientX, y: event.clientY };
        refresh();
      });
      listen(window, 'pointerup', release);
      listen(canvas, 'pointercancel', release);
      listen(canvas, 'pointerleave', () => { if (pond) pond.setPointer(pond.pointer.x, pond.pointer.y, false); release(); });
      listen(canvas, 'wheel', event => { flow.x += event.deltaX * .0016; flow.y += event.deltaY * .0016; }, { passive: true });
    }
    const resize = new ResizeObserver(fit);
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) refresh(); else pause();
    });
    resize.observe(canvas);
    viewport.observe(canvas);
    listen(document, 'visibilitychange', () => { if (document.hidden) pause(); else refresh(); });
    listen(motion, 'change', () => { last = null; refresh(); });
    fit();
    const api = {
      feed, ripple, setLook, setBackdrop,
      destroy() {
        if (closed) return;
        closed = true; loadId++; pause(); release();
        resize.disconnect(); viewport.disconnect(); controller.abort();
        fish?.dispose(); props?.dispose(); renderer.dispose();
      },
    };
    api.ready = options.backdrop ? setBackdrop(options.backdrop) : Promise.resolve();
    return api;
  }
  return createKoiPond;
})();
