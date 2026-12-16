mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, circ, ell, hash, poly }) =>
    (u, v, t) => {
      let d = 0;
      if (ell(u, v, 0, -0.05, 0.75, 0.6) < 0 && v < -0.05) {
        d = 0.75;
        for (const [sx, sy, r] of [
          [-0.35, -0.3, 0.1],
          [0.1, -0.45, 0.08],
          [0.4, -0.2, 0.09],
          [-0.05, -0.18, 0.07],
        ])
          if (circ(u, v, sx, sy, r) < 0) d = 0.15;
      }
      if (Math.abs(v + 0.05) < 0.035 && Math.abs(u) < 0.75) d = 1;
      const st = poly(u, v, [
        [-0.15, -0.05],
        [0.15, -0.05],
        [0.2, 0.75],
        [-0.2, 0.75],
      ]);
      if (st < 0) d = Math.max(d, 0.4);
      d = Math.max(d, fill(Math.abs(st) - 0.015) * 0.8);
      for (let i = 0; i < 10; i++) {
        const ph = (t * 0.15 + hash(i, 3)) % 1;
        if (
          Math.hypot(
            u - (hash(i, 4) - 0.5) * 1.8 - 0.1 * Math.sin(t + i),
            v + 0.15 + ph * 1.1,
          ) < 0.04
        )
          d = Math.max(d, 1 - ph);
      }
      return d;
    },
);
