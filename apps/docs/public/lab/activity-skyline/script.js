(() => {
  const DAY = 86_400_000;
  const colors = {
    mov: '#e29462',
    wav: '#b2552f',
    srt: '#763820',
    jpg: '#d9b48c',
    pdf: '#ee5a1c',
    mkv: '#4f2618',
    mp4: '#c98257',
    png: '#9b6a55',
  };
  const otherColors = ['#a85a38', '#f0b48a', '#7d3c24', '#d06a3c'];
  function formatColor(ext) {
    return Object.hasOwn(colors, ext)
      ? colors[ext]
      : otherColors[Array.from(ext).reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % otherColors.length];
  }

  function fileTotal(files) {
    return files.reduce((total, file) => total + (file.count ?? 1), 0);
  }

  function groupFormats(files) {
    const groups = new Map();
    for (const file of files) {
      if (!groups.has(file.format)) groups.set(file.format, []);
      groups.get(file.format).push(file);
    }
    return [...groups].sort(([a, x], [b, y]) => fileTotal(y) - fileTotal(x) || a.localeCompare(b));
  }

  function byteScale(sizes) {
    let min = Infinity,
      max = 0;
    for (const size of sizes) {
      const magnitude = Math.log1p(size);
      min = Math.min(min, magnitude);
      max = Math.max(max, magnitude);
    }
    return (size) =>
      0.35 + (max === min ? (size ? 1.5 : 0) : 3.2 * Math.pow((Math.log1p(size) - min) / (max - min), 1.1));
  }

  function timeline(files, year) {
    const start = Date.UTC(year, 0, 1);
    const days = (Date.UTC(year + 1, 0, 1) - start) / DAY;
    const offset = new Date(start).getUTCDay();
    const tiles = Array.from({ length: days }, (_, i) => ({
      x: Math.floor((offset + i) / 7) + 0.5,
      z: ((offset + i) % 7) - 3,
      date: new Date(start + i * DAY).toISOString().slice(0, 10),
      files: [],
      size: 0,
    }));
    for (const file of files) {
      const day = tiles[(Date.parse(file.date) - start) / DAY];
      if (day) {
        day.files.push(file);
        day.size += file.size;
      }
    }
    const height = byteScale(tiles.filter((day) => day.files.length).map((day) => day.size));
    const bars = [],
      labels = [];
    for (const [index, tile] of tiles.entries()) {
      if (tile.date.endsWith('-01'))
        labels.push({
          text: new Date(tile.date).toLocaleString('en', { month: 'short', timeZone: 'UTC' }),
          x: tile.x,
        });
      if (!tile.files.length) continue;
      const h = height(tile.size);
      const segments = groupFormats(tile.files).map(([ext, files]) => {
        const bytes = files.reduce((sum, f) => sum + f.size, 0);
        return {
          ext,
          count: fileTotal(files),
          bytes,
          h: Math.max(
            0.06,
            tile.size ? (h * bytes) / tile.size : (h * fileTotal(files)) / fileTotal(tile.files),
          ),
        };
      });
      tile.segments = segments;
      const sum = segments.reduce((total, seg) => total + seg.h, 0);
      let base = 0;
      for (const seg of segments) {
        seg.h *= h / sum;
        seg.base = base;
        base += seg.h;
      }
      bars.push({ tile: index, x: tile.x, z: tile.z, h, segments });
    }
    return { tiles, bars, labels, width: Math.ceil((days + offset) / 7), depth: 7, foot: 0.8 };
  }

  // Cabinet projection keeps the floor and chart labels on the same grid.
  const riseX = Math.cos(Math.PI / 5),
    riseY = Math.sin(Math.PI / 5);
  function projection(layout, w, h) {
    const depth = layout.depth / 2 + 0.65;
    const maxHeight = layout.bars.reduce((max, b) => Math.max(max, b.h), 1);
    const left = -depth * riseX - 0.4,
      right = layout.width + depth * riseX + 0.4;
    const low = -depth * riseY,
      high = maxHeight + depth * riseY;
    const padX = Math.min(42, w * 0.035),
      top = 12,
      bottom = 30;
    const scale = Math.min((w - 2 * padX) / (right - left), Math.max(1, h - top - bottom) / (high - low));
    const originX = (w - (right - left) * scale) / 2 - left * scale;
    const originY = top + (h - top - bottom - (high - low) * scale) / 2 + high * scale;
    return {
      scale,
      originX,
      originY,
      point: (x, y, z) => [originX + (x - z * riseX) * scale, originY - (y - z * riseY) * scale],
    };
  }

  function createRenderer(canvas) {
    const ctx = canvas.getContext('2d');
    let layout,
      positions,
      hit = [],
      ratio = 1;
    let bars, cells;
    function setLayout(next) {
      layout = next;
      bars = new Map(layout.bars.map((bar) => [bar.tile, bar]));
      cells = layout.tiles
        .map((tile, index) => ({ tile, index }))
        .sort((a, b) => a.tile.z - b.tile.z || a.tile.x - b.tile.x);
    }
    function resize(w, h) {
      ratio = Math.min(devicePixelRatio, 2);
      canvas.width = Math.round(w * ratio);
      canvas.height = Math.round(h * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      positions = projection(layout, w, h);
    }
    function render(time, selected) {
      ctx.clearRect(0, 0, canvas.width / ratio, canvas.height / ratio);
      hit = [];
      const palette = getComputedStyle(canvas);
      const floor = palette.getPropertyValue('--sky-floor').trim();
      const edges = palette.getPropertyValue('--sky-edge').trim();
      const selection = palette.getPropertyValue('--sky-selected').trim();
      const point = positions.point;
      function face(corners, color, index, opacity = 1, edge = 0) {
        const path = new Path2D();
        corners.forEach(([x, y, z], i) => {
          const [px, py] = point(x, y, z);
          if (i === 0) path.moveTo(px, py);
          else path.lineTo(px, py);
        });
        path.closePath();
        ctx.fillStyle = color;
        ctx.globalAlpha = opacity;
        ctx.fill(path);
        ctx.globalAlpha = 1;
        if (edge > 0) {
          ctx.strokeStyle = 'rgba(' + edges + ',' + edge + ')';
          ctx.lineWidth = 0.8;
          ctx.stroke(path);
        }
        if (index === selected) {
          ctx.strokeStyle = selection;
          ctx.lineWidth = 1;
          ctx.stroke(path);
        }
        hit.push({ index, path });
      }

      const speed = (layout.width + layout.depth) / 2.4;
      for (const {
        tile: { x, z },
        index,
      } of cells) {
        if (time < 0.15 + x / speed) continue;
        const a = 0.42;
        face(
          [
            [x - a, 0, z - a],
            [x + a, 0, z - a],
            [x + a, 0, z + a],
            [x - a, 0, z + a],
          ],
          floor,
          index,
        );
        const bar = bars.get(index);
        if (!bar) continue;
        const age = time - 0.65 - x / speed;
        const progress = Math.min(1, Math.max(0, age / 1.4));
        const current = bar.h * (1 - (1 - progress) ** 3);
        const fillProgress = Math.min(1, Math.max(0, (age - 1.33) / 1.5));
        const filled = bar.h * fillProgress * fillProgress * (3 - 2 * fillProgress);
        const r = layout.foot / 2;
        function block(bottom, top, color, opacity, edge) {
          face(
            [
              [x - r, top, z + r],
              [x + r, top, z + r],
              [x + r, bottom, z + r],
              [x - r, bottom, z + r],
            ],
            color,
            index,
            0.83 * opacity,
            edge,
          );
          face(
            [
              [x + r, top, z - r],
              [x + r, top, z + r],
              [x + r, bottom, z + r],
              [x + r, bottom, z - r],
            ],
            color,
            index,
            0.61 * opacity,
            edge,
          );
          face(
            [
              [x - r, top, z - r],
              [x + r, top, z - r],
              [x + r, top, z + r],
              [x - r, top, z + r],
            ],
            color,
            index,
            opacity,
            edge,
          );
        }
        for (const seg of bar.segments) {
          if (current <= seg.base) break;
          const top = Math.min(current, seg.base + seg.h),
            color = formatColor(seg.ext);
          if (filled < top) block(Math.max(seg.base, filled), top, color, 0.16, 0.55);
          if (filled > seg.base) block(seg.base, Math.min(filled, top), color, 1, 0);
        }
      }
    }
    function pick(x, y) {
      for (let i = hit.length - 1; i >= 0; i--)
        if (ctx.isPointInPath(hit[i].path, x * ratio, y * ratio)) return hit[i].index;
      return -1;
    }
    return { setLayout, resize, render, pick };
  }

  const formatDate = new Intl.DateTimeFormat('en', { dateStyle: 'medium', timeZone: 'UTC' });
  const number = new Intl.NumberFormat();
  function bytes(value) {
    const units = ['B', 'KiB', 'MiB', 'GiB', 'TiB', 'PiB'];
    const index = value < 1 ? 0 : Math.min(units.length - 1, Math.floor(Math.log(value) / Math.log(1024)));
    return number.format(Number((value / 1024 ** index).toFixed(index ? 1 : 0))) + ' ' + units[index];
  }

  class ActivitySkyline extends HTMLElement {
    static observedAttributes = ['data-theme'];
    attributeChangedCallback() {
      if (this.layout && this.stage?.clientWidth) this.view.render(this.elapsed, this.selected);
    }

    constructor() {
      super();
      this.selected = -1;
      this.motion = matchMedia('(prefers-reduced-motion: reduce)');
      this.elapsed = 6.5;
    }

    connectedCallback() {
      if (!this.view) {
        this.innerHTML = `<header><h2>Activity skyline</h2><p><b></b> files <span></span></p></header>
        <div class="sky-stage" tabindex="0" role="group" aria-label="Daily file activity. Use the arrow keys to inspect days.">
          <canvas aria-hidden="true"></canvas><div class="sky-months" aria-hidden="true"></div>
          <output class="sky-tip" hidden></output>
        </div><p class="sky-empty" hidden>No activity for this year.</p><ul aria-label="File counts by format"></ul>`;
        this.stage = this.querySelector('.sky-stage');
        this.tip = this.querySelector('output');
        this.view = createRenderer(this.querySelector('canvas'));
        const point = (event) => {
          const bounds = this.stage.getBoundingClientRect();
          const x = event.clientX - bounds.left,
            y = event.clientY - bounds.top;
          this.inspect(this.view.pick(x, y), x, y);
        };
        this.stage.addEventListener('pointermove', point);
        this.stage.addEventListener('pointerdown', point);
        this.stage.addEventListener('pointerleave', () => this.inspect(-1));
        this.stage.addEventListener('blur', () => this.inspect(-1));
        this.stage.addEventListener('keydown', (event) => {
          const steps = { ArrowLeft: -7, ArrowRight: 7, ArrowUp: -1, ArrowDown: 1 };
          if (event.key === 'Escape') {
            this.inspect(-1);
            return;
          }
          if (!Object.hasOwn(steps, event.key) && !['Home', 'End'].includes(event.key)) return;
          event.preventDefault();
          const last = this.layout.tiles.length - 1;
          let index =
            this.selected < 0 ? (this.layout.bars[0]?.tile ?? 0) : this.selected + (steps[event.key] ?? 0);
          if (event.key === 'Home') index = 0;
          if (event.key === 'End') index = last;
          index = Math.min(last, Math.max(0, index));
          const tile = this.layout.tiles[index];
          const height = this.layout.bars.find((bar) => bar.tile === index)?.h ?? 0;
          const xy = projection(this.layout, this.stage.clientWidth, this.stage.clientHeight).point(
            tile.x,
            height,
            tile.z,
          );
          this.inspect(index, ...xy);
        });
        this.resize = new ResizeObserver(() => this.size());
      }
      this.resize.observe(this.stage);
      this.setData(this.records ?? [], this.year);
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.resize.disconnect();
    }

    // Each record is a UTC day, format, total bytes and optional number of files.
    setData(records, year) {
      if (!Array.isArray(records)) throw new TypeError('Expected an array of activity records.');
      const files = records.map(({ date, format, size, count = 1 }) => {
        const timestamp = Date.parse(date);
        if (
          !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
          !Number.isFinite(timestamp) ||
          new Date(timestamp).toISOString().slice(0, 10) !== date ||
          !Number.isFinite(size) ||
          size < 0 ||
          !Number.isSafeInteger(count) ||
          count < 1
        )
          throw new TypeError('Invalid daily activity record.');
        return { date, format: String(format || 'other').toLowerCase(), size, count };
      });
      this.year =
        year ??
        (files.reduce((latest, file) => Math.max(latest, Number(file.date.slice(0, 4))), 0) ||
          new Date().getUTCFullYear());
      if (!Number.isInteger(this.year) || this.year < 1000 || this.year > 9999)
        throw new RangeError('Expected a four-digit year.');
      this.records = files;
      if (!this.view) return;
      const visible = files.filter((file) => Number(file.date.slice(0, 4)) === this.year);
      this.layout = timeline(visible, this.year);
      this.view.setLayout(this.layout);
      this.selected = -1;
      this.tip.hidden = true;
      this.stage.hidden = !visible.length;
      this.querySelector('.sky-empty').hidden = !!visible.length;
      const total = fileTotal(visible);
      this.querySelector('header p').replaceChildren();
      const count = document.createElement('b'),
        size = document.createElement('span');
      count.textContent = number.format(total);
      size.textContent = bytes(visible.reduce((sum, file) => sum + file.size, 0));
      this.querySelector('header p').append(count, total === 1 ? ' file' : ' files', size);
      this.querySelector('ul').replaceChildren(
        ...groupFormats(visible).map(([format, group]) => {
          const item = document.createElement('li');
          item.style.setProperty('--segment', formatColor(format));
          item.textContent = format.toUpperCase() + '  ' + number.format(fileTotal(group));
          return item;
        }),
      );
      this.size();
    }

    size() {
      if (!this.layout || !this.stage.clientWidth) return;
      const w = this.stage.clientWidth,
        h = this.stage.clientHeight;
      this.view.resize(w, h);
      const camera = projection(this.layout, w, h);
      const axis = this.querySelector('.sky-months');
      axis.replaceChildren();
      let previous = -Infinity;
      for (const label of this.layout.labels) {
        const x = camera.point(label.x, 0, 0)[0];
        if (x - previous < 27) continue;
        const month = document.createElement('span');
        month.textContent = label.text;
        month.style.left = x + 'px';
        month.style.top = Math.min(h - 17, camera.point(0, 0, this.layout.depth / 2)[1] + 7) + 'px';
        axis.append(month);
        previous = x;
      }
      this.view.render(this.elapsed, this.selected);
    }

    replay() {
      cancelAnimationFrame(this.frame);
      if (!this.isConnected || !this.layout?.bars.length) return;
      const start = performance.now();
      const draw = (now) => {
        this.elapsed = this.motion.matches ? 6.5 : Math.min(6.5, ((now - start) / 1250) * 6.5);
        if (this.stage.clientWidth) this.view.render(this.elapsed, this.selected);
        if (this.elapsed < 6.5) this.frame = requestAnimationFrame(draw);
      };
      draw(start);
    }

    inspect(index, x, y) {
      const changed = this.selected !== index;
      this.selected = index;
      if (changed) this.view.render(this.elapsed, index);
      this.tip.hidden = index < 0;
      if (index < 0) return;
      if (changed) {
        const day = this.layout.tiles[index],
          count = fileTotal(day.files);
        const title = document.createElement('strong');
        title.textContent = formatDate.format(new Date(day.date));
        const summary = number.format(count) + (count === 1 ? ' file' : ' files') + ' · ' + bytes(day.size);
        this.tip.replaceChildren(title, summary);
        for (const segment of day.segments ?? []) {
          const row = document.createElement('span');
          row.textContent = segment.ext.toUpperCase() + ' · ' + segment.count + ' · ' + bytes(segment.bytes);
          this.tip.append(row);
        }
      }
      this.tip.style.left =
        Math.max(0, Math.min(x + 12, this.stage.clientWidth - this.tip.offsetWidth)) + 'px';
      this.tip.style.top =
        Math.max(0, Math.min(y + 10, this.stage.clientHeight - this.tip.offsetHeight)) + 'px';
    }
  }

  if (!customElements.get('freeui-activity-skyline'))
    customElements.define('freeui-activity-skyline', ActivitySkyline);
})();
