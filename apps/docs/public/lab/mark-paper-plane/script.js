mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, rot, seg, poly }) =>
    (u, v, t) => {
      let d = 0;
      for (let i = 1; i < 14; i++) {
        const tt = t - i * 0.12;
        if (
          Math.hypot(
            u - 0.5 * Math.sin(tt * 0.5) + i * 0.09,
            v - 0.25 * Math.sin(tt),
          ) < 0.03
        )
          d = Math.max(d, 0.8 - i * 0.05);
      }
      const [x, y] = rot(
        u - 0.5 * Math.sin(t * 0.5),
        v - 0.25 * Math.sin(t),
        0.3 * Math.cos(t),
      );
      const b = poly(x, y, [
        [0.45, 0],
        [-0.35, -0.28],
        [-0.2, 0],
        [-0.35, 0.18],
      ]);
      if (b < 0) d = y < 0 ? 0.85 : 0.45;
      return Math.max(
        d,
        fill(Math.abs(b) - 0.015) * 0.9 * (b < 0.05 ? 1 : 0),
        fill(seg(x, y, 0.45, 0, -0.2, 0) - 0.012) * 0.95,
      );
    },
);
