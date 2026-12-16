mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, circ }) =>
    (u, v, t) => {
      const c = t % 5,
        open = c < 0.18 ? Math.abs(c - 0.09) / 0.09 : 1,
        h = 0.62 * open + 0.001,
        w = 1.05,
        R = (w * w + h * h) / (2 * h);
      const lx = 0.3 * Math.sin(t * 0.9),
        ly = 0.12 * Math.sin(t * 1.3);
      const a = Math.max(circ(u, v, 0, R - h, R), circ(u, v, 0, -(R - h), R));
      let d = fill(Math.abs(a) - 0.025);
      if (a < 0) {
        let k = 0.12;
        if (circ(u, v, lx, ly, 0.36) < 0) {
          k = 0.55 + 0.18 * Math.sin(Math.atan2(v - ly, u - lx) * 12);
          if (circ(u, v, lx, ly, 0.15) < 0) k = 1;
          if (circ(u, v, lx - 0.08, ly - 0.08, 0.05) < 0) k = 0;
        }
        d = Math.max(d, k);
      }
      return d;
    },
);
