mountGhostboardMark(
  document.querySelector(".mark"),
  ({ cl, fill, circ, ell, poly }) =>
    (u, v, t) => {
      const p = 0.75 + 0.25 * Math.sin(t * 1.8),
        ang = Math.atan2(v + 0.1, u),
        r = Math.hypot(u, v + 0.1);
      let d =
        Math.pow(0.5 + 0.5 * Math.sin(ang * 9 + t * 0.6), 6) *
        cl(1.1 - r) *
        0.55 *
        p;
      const plate = ell(u, v, 0, 0.05, 0.42, 0.7);
      if (plate < 0) d = 0.3;
      d = Math.max(d, fill(Math.abs(plate) - 0.02) * 0.8);
      return Math.min(
        circ(u, v, 0, -0.15, 0.2),
        poly(u, v, [
          [-0.08, -0.05],
          [0.08, -0.05],
          [0.16, 0.45],
          [-0.16, 0.45],
        ]),
      ) < 0
        ? p
        : d;
    },
);
