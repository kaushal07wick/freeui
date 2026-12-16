mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, circ, ell, rot }) =>
    (u, v, t) => {
      let d = fill(circ(u, v, 0, 0, 0.16));
      for (let i = 0; i < 3; i++) {
        const a = (i * Math.PI) / 3,
          [x, y] = rot(u, v, a);
        d = Math.max(
          d,
          fill(Math.abs(ell(x, y, 0, 0, 0.95, 0.3)) - 0.012, 0.04) * 0.5,
        );
        const g = t * (1.4 + i * 0.3) + i * 2,
          [px, py] = rot(0.95 * Math.cos(g), 0.3 * Math.sin(g), -a);
        d = Math.max(d, fill(circ(u, v, px, py, 0.07)));
      }
      return d;
    },
);
