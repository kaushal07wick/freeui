mountGhostboardMark(
  document.querySelector(".mark"),
  ({ fill, circ, rot, poly }) =>
    (u, v, t) => {
      const [x, y] = rot(
        u - 0.35 * Math.sin(t * 0.7),
        v - 0.12 * Math.sin(t * 1.4),
        0.25 * Math.sin(t * 0.7),
      );
      const sd = Math.min(
        circ(x, y, 0, 0.18, 0.52),
        poly(x, y, [
          [0, -0.78],
          [0.5, 0.1],
          [-0.5, 0.1],
        ]),
      );
      let d = fill(sd) * 0.6;
      const lens = circ(x, y, 0, 0.08, 0.17);
      d = Math.max(
        d,
        fill(Math.abs(sd + 0.08) - 0.015) * (lens > 0 ? 0.95 : 0),
      );
      if (lens < 0) d = 0.06;
      return Math.max(d, fill(Math.abs(lens) - 0.03));
    },
);
