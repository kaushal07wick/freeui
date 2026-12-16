mountGhostboardMark(
  document.querySelector(".mark"),
  ({ cl, fill, circ, poly }) =>
    (u, v, t) => {
      const fl = 0.85 + 0.15 * Math.sin(t * 9) * Math.sin(t * 5.3);
      let d = cl(0.55 - Math.hypot(u, v + 0.05) * 0.6) * fl * 0.6;
      d = Math.max(
        d,
        fill(
          Math.abs(
            poly(u, v, [
              [-0.32, -0.5],
              [0.32, -0.5],
              [0.42, 0.55],
              [-0.42, 0.55],
            ]),
          ) - 0.03,
        ),
      );
      d = Math.max(
        d,
        fill(
          poly(u, v, [
            [-0.22, -0.72],
            [0.22, -0.72],
            [0.36, -0.5],
            [-0.36, -0.5],
          ]),
        ),
        fill(
          poly(u, v, [
            [-0.48, 0.55],
            [0.48, 0.55],
            [0.48, 0.66],
            [-0.48, 0.66],
          ]),
        ),
      );
      if (v < -0.78)
        d = Math.max(d, fill(Math.abs(circ(u, v, 0, -0.78, 0.14)) - 0.025));
      const sw = 0.06 * Math.sin(t * 4);
      return Math.max(
        d,
        fill(
          Math.min(
            circ(u, v, 0, 0.22, 0.13),
            poly(u, v, [
              [sw, -0.25 * fl],
              [0.12, 0.2],
              [-0.12, 0.2],
            ]),
          ),
          0.08,
        ) * fl,
      );
    },
);
